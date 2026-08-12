# -*- coding: utf-8 -*-
"""Servidor local do diares, acessível também pelo celular na mesma rede Wi-Fi.

Executar:  python tools/servidor.py [porta] [--https] [--sem-sync]

Ao subir, sincroniza sozinho os assets do projeto Android, para o APK nunca
ficar com uma versão velha do app. Use --sem-sync para pular esse passo.

Diferenças em relação ao `python -m http.server`:
  - escuta em todas as interfaces, então o celular alcança pelo IP da rede;
  - envia o MIME correto para .webmanifest (o padrão manda octet-stream e o
    Chrome recusa o manifest, quebrando a instalação do PWA);
  - desliga o cache do navegador, para o service worker pegar versões novas;
  - imprime o endereço da rede local já pronto para digitar no celular;
  - com --https, gera um certificado autoassinado (openssl) e serve por TLS,
    que é o que o Chrome exige para registrar service worker fora do
    localhost. O certificado precisa ser confiado no celular uma vez.
"""

import http.server
import importlib.util
import os
import platform
import signal
import socket
import socketserver
import ssl
import subprocess
import sys
import time

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CERT_DIR = os.path.join(RAIZ, 'tools', 'cert')

ARGS = [a for a in sys.argv[1:] if not a.startswith('--')]
USAR_HTTPS = '--https' in sys.argv
SEM_SYNC = '--sem-sync' in sys.argv
PORTA = int(ARGS[0]) if ARGS else (8443 if USAR_HTTPS else 8123)


def sincronizar_android():
    """Deixa os assets do APK iguais ao app web, a cada subida do servidor.

    Roda antes de servir e nunca interrompe a inicialização: se o projeto
    Android não existir ou algo falhar, o servidor sobe do mesmo jeito.
    """
    caminho = os.path.join(RAIZ, 'tools', 'preparar-apk.py')
    if not os.path.exists(caminho):
        return None
    try:
        spec = importlib.util.spec_from_file_location('preparar_apk', caminho)
        mod = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(mod)
        return mod.sincronizar(silencioso=True)
    except Exception as e:  # noqa: BLE001 - servir o app tem prioridade
        return f'falha na sincronizacao: {e}'


class Handler(http.server.SimpleHTTPRequestHandler):
    extensions_map = {
        **http.server.SimpleHTTPRequestHandler.extensions_map,
        '.webmanifest': 'application/manifest+json',
        '.json': 'application/json',
        '.js': 'text/javascript',
        '.mjs': 'text/javascript',
        '.css': 'text/css',
        '.svg': 'image/svg+xml',
        '.png': 'image/png',
        '.ico': 'image/vnd.microsoft.icon',
    }

    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=RAIZ, **kwargs)

    def end_headers(self):
        # Durante o desenvolvimento o cache atrapalha mais do que ajuda:
        # o service worker já cuida do offline.
        self.send_header('Cache-Control', 'no-store, must-revalidate')
        self.send_header('Service-Worker-Allowed', '/')
        super().end_headers()

    def log_message(self, formato, *args):
        # Silencia o ruído de cada arquivo servido; mantém só erros.
        if args and str(args[1]).startswith(('4', '5')):
            super().log_message(formato, *args)


def ip_da_rede():
    """Descobre o IP desta máquina na rede local (sem depender de DNS)."""
    s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
    try:
        s.connect(('10.255.255.255', 1))
        return s.getsockname()[0]
    except OSError:
        return None
    finally:
        s.close()


class Servidor(socketserver.ThreadingTCPServer):
    allow_reuse_address = True
    daemon_threads = True


def gerar_certificado(ip):
    """Cria um certificado autoassinado válido para localhost e para o IP da rede."""
    os.makedirs(CERT_DIR, exist_ok=True)
    cert = os.path.join(CERT_DIR, 'cert.pem')
    chave = os.path.join(CERT_DIR, 'key.pem')

    san = 'DNS:localhost,IP:127.0.0.1'
    if ip:
        san += f',IP:{ip}'

    # Regera se o IP da rede mudou (o certificado precisa cobrir o IP atual).
    if os.path.exists(cert) and os.path.exists(chave):
        try:
            saida = subprocess.run(
                ['openssl', 'x509', '-in', cert, '-noout', '-text'],
                capture_output=True, text=True, check=True).stdout
            if not ip or f'IP Address:{ip}' in saida:
                return cert, chave
            print('IP da rede mudou; gerando um certificado novo.')
        except (OSError, subprocess.CalledProcessError):
            pass

    print('Gerando certificado autoassinado...')
    try:
        subprocess.run([
            'openssl', 'req', '-x509', '-newkey', 'rsa:2048', '-sha256',
            '-days', '825', '-nodes',
            '-keyout', chave, '-out', cert,
            '-subj', '/CN=diares',
            '-addext', f'subjectAltName={san}',
            '-addext', 'basicConstraints=critical,CA:TRUE',
        ], capture_output=True, check=True)
    except FileNotFoundError:
        print('ERRO: openssl nao encontrado. Rode sem --https ou instale o openssl.')
        sys.exit(1)
    except subprocess.CalledProcessError as e:
        print('ERRO ao gerar o certificado:', e.stderr.decode('utf-8', 'replace'))
        sys.exit(1)

    print(f'Certificado em {cert}')
    return cert, chave


def _porta_do_endpoint(endpoint):
    """Extrai a porta de endpoints IPv4/IPv6 impressos pelo netstat."""
    try:
        return int(endpoint.rsplit(':', 1)[1])
    except (IndexError, ValueError):
        return None


def _pids_escutando(porta):
    """Retorna somente os processos em LISTEN na porta informada."""
    pids = set()

    if platform.system() == 'Windows':
        try:
            resultado = subprocess.run(
                ['netstat', '-ano', '-p', 'TCP'],
                check=False,
                capture_output=True,
                text=True,
            )
        except OSError:
            return pids

        for linha in resultado.stdout.splitlines():
            partes = linha.split()
            if len(partes) < 5 or partes[0].upper() != 'TCP':
                continue
            estado = partes[-2].upper()
            # O nome pode variar conforme o idioma do Windows. O endpoint
            # remoto zerado também identifica uma entrada que está escutando.
            remoto_zerado = _porta_do_endpoint(partes[2]) == 0
            if estado not in {'LISTENING', 'ESCUTANDO'} and not remoto_zerado:
                continue
            if _porta_do_endpoint(partes[1]) != porta:
                continue
            try:
                pid = int(partes[-1])
            except ValueError:
                continue
            if pid > 0 and pid != os.getpid():
                pids.add(pid)
        return pids

    # Linux/macOS: tenta lsof e depois fuser. O fuser escreve o rótulo da
    # porta em stderr; só stdout é analisado para não confundir porta com PID.
    comandos = (
        ['lsof', '-nP', '-ti', f'TCP:{porta}', '-sTCP:LISTEN'],
        ['fuser', '-n', 'tcp', str(porta)],
    )
    for comando in comandos:
        try:
            resultado = subprocess.run(
                comando,
                check=False,
                capture_output=True,
                text=True,
            )
        except OSError:
            continue
        for pid_texto in resultado.stdout.split():
            try:
                pid = int(pid_texto)
            except ValueError:
                continue
            if pid > 0 and pid != os.getpid():
                pids.add(pid)
        if pids:
            break
    return pids


def liberar_porta(porta, timeout=4.0):
    """Encerra processos anteriores e confirma que a porta ficou livre."""
    pids = _pids_escutando(porta)
    if not pids:
        return

    for pid in sorted(pids):
        try:
            if platform.system() == 'Windows':
                resultado = subprocess.run(
                    ['taskkill', '/F', '/T', '/PID', str(pid)],
                    check=False,
                    capture_output=True,
                )
                if resultado.returncode != 0 and pid in _pids_escutando(porta):
                    raise OSError(f'taskkill retornou {resultado.returncode}')
            else:
                os.kill(pid, signal.SIGTERM)
            print(f'  Processo anterior na porta {porta} (PID {pid}) encerrado.')
        except OSError as erro:
            raise RuntimeError(
                f'nao foi possivel encerrar o PID {pid} na porta {porta}: {erro}'
            ) from erro

    limite = time.monotonic() + timeout
    restantes = _pids_escutando(porta)
    while restantes and time.monotonic() < limite:
        time.sleep(0.1)
        restantes = _pids_escutando(porta)

    if restantes:
        lista = ', '.join(str(pid) for pid in sorted(restantes))
        raise RuntimeError(
            f'a porta {porta} continua ocupada pelo(s) PID(s) {lista}'
        )


def _interromper_servidor(_sinal, _quadro):
    """Transforma sinais de encerramento em uma saída limpa do serve_forever."""
    raise KeyboardInterrupt


def _configurar_sinais_de_encerramento():
    for nome in ('SIGTERM', 'SIGBREAK'):
        sinal = getattr(signal, nome, None)
        if sinal is not None:
            signal.signal(sinal, _interromper_servidor)


def main():
    try:
        liberar_porta(PORTA)
    except RuntimeError as erro:
        print(f'ERRO: {erro}')
        return 1

    ip = ip_da_rede()
    esquema = 'https' if USAR_HTTPS else 'http'

    print(f'diares servindo {RAIZ}\n')

    if not SEM_SYNC:
        resumo = sincronizar_android()
        if resumo:
            print(f'  Android/APK: {resumo}')

    print(f'  Neste computador:   {esquema}://localhost:{PORTA}')
    if ip:
        print(f'  No celular (Wi-Fi): {esquema}://{ip}:{PORTA}')

    if not USAR_HTTPS:
        print('\n  Aviso: por HTTP, o app abre no celular mas nao instala nem')
        print('  funciona offline (o navegador exige origem segura). Para instalar,')
        print('  rode com --https ou veja o README.')
    print('\n  Ctrl+C para parar.\n')

    try:
        httpd = Servidor(('0.0.0.0', PORTA), Handler)
    except OSError as erro:
        print(f'ERRO: nao foi possivel abrir a porta {PORTA}: {erro}')
        return 1

    if USAR_HTTPS:
        cert, chave = gerar_certificado(ip)
        ctx = ssl.SSLContext(ssl.PROTOCOL_TLS_SERVER)
        ctx.load_cert_chain(cert, chave)
        httpd.socket = ctx.wrap_socket(httpd.socket, server_side=True)

    _configurar_sinais_de_encerramento()
    try:
        with httpd:
            httpd.serve_forever()
    except KeyboardInterrupt:
        print('\nservidor encerrado; porta liberada')
    finally:
        # É seguro chamar novamente após o context manager e deixa explícita
        # a garantia de que o socket não sobreviverá ao fim do programa.
        httpd.server_close()
    return 0


if __name__ == '__main__':
    raise SystemExit(main())
