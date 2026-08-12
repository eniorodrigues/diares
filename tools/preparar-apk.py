# -*- coding: utf-8 -*-
"""Prepara o projeto Android: copia o app web para os assets e gera os ícones.

Executar:  python tools/preparar-apk.py [--assets] [--forcar] [--silencioso]

  --assets      só copia os arquivos web, não mexe nos ícones do launcher
  --forcar      regera os ícones mesmo que já estejam atualizados
  --silencioso  imprime apenas o resumo de uma linha (usado pelo servidor)

O servidor (tools/servidor.py) chama isso sozinho ao subir, então na prática
basta rodar o sistema para o APK ficar com a versão atual do app. Não precisa
de JDK nem do Android SDK: aqui só copiamos arquivos e geramos PNGs.
"""

import importlib.util
import os
import shutil
import sys

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ANDROID = os.path.join(RAIZ, 'android', 'app', 'src', 'main')
ASSETS = os.path.join(ANDROID, 'assets', 'www')
RES = os.path.join(ANDROID, 'res')
GERADOR = os.path.join(RAIZ, 'tools', 'gerar-icones.py')

# Arquivos do app web que vão para dentro do APK.
ARQUIVOS = ['index.html', 'style.css', 'app.js', 'sw.js', 'manifest.webmanifest']
PASTAS = ['icons']

# Densidades do launcher: (pasta, ícone legado, foreground adaptativo)
DENSIDADES = [
    ('mipmap-mdpi', 48, 108),
    ('mipmap-hdpi', 72, 162),
    ('mipmap-xhdpi', 96, 216),
    ('mipmap-xxhdpi', 144, 324),
    ('mipmap-xxxhdpi', 192, 432),
]

ADAPTATIVO = '''<?xml version="1.0" encoding="utf-8"?>
<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">
    <background android:drawable="@color/icone_fundo" />
    <foreground android:drawable="@mipmap/ic_launcher_foreground" />
</adaptive-icon>
'''


def carregar_gerador():
    """Importa gerar-icones.py (o hífen impede o import normal)."""
    spec = importlib.util.spec_from_file_location('gerar_icones', GERADOR)
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def projeto_android_existe():
    return os.path.isdir(os.path.join(RAIZ, 'android', 'app'))


def copiar_assets():
    """Copia os arquivos web para dentro do projeto Android.

    Só reescreve o que mudou: assim o Gradle não invalida o build inteiro a
    cada vez que o servidor sobe.
    """
    os.makedirs(ASSETS, exist_ok=True)

    esperados = set()
    alterados = 0

    def copiar(origem, destino):
        nonlocal alterados
        esperados.add(os.path.normpath(destino))
        if os.path.exists(destino):
            o, d = os.stat(origem), os.stat(destino)
            if o.st_size == d.st_size and int(o.st_mtime) <= int(d.st_mtime):
                return
        os.makedirs(os.path.dirname(destino), exist_ok=True)
        shutil.copy2(origem, destino)
        alterados += 1

    faltando = []
    for nome in ARQUIVOS:
        origem = os.path.join(RAIZ, nome)
        if os.path.exists(origem):
            copiar(origem, os.path.join(ASSETS, nome))
        else:
            faltando.append(nome)

    for pasta in PASTAS:
        base = os.path.join(RAIZ, pasta)
        if not os.path.isdir(base):
            continue
        for dirpath, _, arquivos in os.walk(base):
            rel = os.path.relpath(dirpath, RAIZ)
            for arq in arquivos:
                copiar(os.path.join(dirpath, arq), os.path.join(ASSETS, rel, arq))

    # Remove do APK o que não existe mais no app web.
    removidos = 0
    for dirpath, _, arquivos in os.walk(ASSETS):
        for arq in arquivos:
            caminho = os.path.normpath(os.path.join(dirpath, arq))
            if caminho not in esperados:
                os.remove(caminho)
                removidos += 1

    return alterados, removidos, faltando


def icones_desatualizados():
    """Os ícones do launcher precisam ser regerados?"""
    if not os.path.exists(GERADOR):
        return False
    ref = os.path.getmtime(GERADOR)
    for pasta, _, _ in DENSIDADES:
        destino = os.path.join(RES, pasta)
        for nome in ('ic_launcher.png', 'ic_launcher_round.png', 'ic_launcher_foreground.png'):
            caminho = os.path.join(destino, nome)
            if not os.path.exists(caminho) or os.path.getmtime(caminho) < ref:
                return True
    return False


def gerar_launcher(log=print):
    from PIL import Image, ImageDraw
    g = carregar_gerador()

    for pasta, tam_legado, tam_fg in DENSIDADES:
        destino = os.path.join(RES, pasta)
        os.makedirs(destino, exist_ok=True)

        g.gerar(tam_legado).save(
            os.path.join(destino, 'ic_launcher.png'), 'PNG', optimize=True)

        # Versão circular para launchers antigos.
        cheio = g.gerar(tam_legado, fundo_redondo=False)
        circ = Image.new('L', (tam_legado, tam_legado), 0)
        ImageDraw.Draw(circ).ellipse([0, 0, tam_legado - 1, tam_legado - 1], fill=255)
        redondo = Image.new('RGBA', (tam_legado, tam_legado), (0, 0, 0, 0))
        redondo.paste(cheio, (0, 0), circ)
        redondo.save(os.path.join(destino, 'ic_launcher_round.png'), 'PNG', optimize=True)

        g.gerar_foreground(tam_fg).save(
            os.path.join(destino, 'ic_launcher_foreground.png'), 'PNG', optimize=True)

        log(f'  {pasta}: {tam_legado}px legado + {tam_fg}px foreground')

    anydpi = os.path.join(RES, 'mipmap-anydpi-v26')
    os.makedirs(anydpi, exist_ok=True)
    for nome in ('ic_launcher.xml', 'ic_launcher_round.xml'):
        with open(os.path.join(anydpi, nome), 'w', encoding='utf-8') as f:
            f.write(ADAPTATIVO)
    log('  mipmap-anydpi-v26: icone adaptativo')


def sincronizar(silencioso=False, so_assets=False, forcar_icones=False):
    """Sincroniza o projeto Android. Devolve uma linha de resumo.

    Nunca levanta exceção: é chamado na subida do servidor e uma falha aqui
    não pode impedir o app de rodar no computador.
    """
    if not projeto_android_existe():
        return 'projeto android/ ausente, sincronizacao ignorada'

    log = (lambda *a, **k: None) if silencioso else print

    try:
        alterados, removidos, faltando = copiar_assets()
    except OSError as e:
        return f'falha ao copiar assets: {e}'

    partes = []
    if alterados:
        partes.append(f'{alterados} arquivo(s) atualizado(s)')
    if removidos:
        partes.append(f'{removidos} removido(s)')
    if faltando:
        partes.append(f'AVISO: nao encontrado(s): {", ".join(faltando)}')

    if not so_assets and (forcar_icones or icones_desatualizados()):
        try:
            log('\nIcones do launcher:')
            gerar_launcher(log)
            partes.append('icones regerados')
        except ImportError:
            partes.append('AVISO: Pillow ausente, icones nao regerados')
        except Exception as e:  # noqa: BLE001 - não pode derrubar o servidor
            partes.append(f'AVISO: falha ao gerar icones: {e}')

    return '; '.join(partes) if partes else 'ja estava atualizado'


def main():
    silencioso = '--silencioso' in sys.argv
    resumo = sincronizar(
        silencioso=silencioso,
        so_assets='--assets' in sys.argv,
        forcar_icones='--forcar' in sys.argv,
    )

    if silencioso:
        print(resumo)
        return

    print('Projeto Android do diares')
    print(f'  {resumo}')
    print('\nPara gerar o APK sao necessarios JDK 17 + Android SDK:')
    print('  1. Abra a pasta android/ no Android Studio e use Build > Build APK(s).')
    print('  2. Ou pela linha de comando, dentro de android/:')
    print('     $env:JAVA_HOME = "C:\\Program Files\\Android\\Android Studio\\jbr"')
    print('     .\\gradlew.bat assembleDebug')
    print('\n  O APK sai em android/app/build/outputs/apk/debug/app-debug.apk')


if __name__ == '__main__':
    main()
