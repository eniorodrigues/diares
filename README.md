# diares

Um mapa privado do seu ritmo emocional. Web app estático, sem dependências,
sem back-end e sem contas: todos os dados ficam no `localStorage` do próprio
aparelho e nunca saem dele.

## O que tem

- **Entradas** com humor, atividades, nota, data e hora, agrupadas por dia.
- **Humores personalizáveis**: crie, renomeie, escolha rosto e cor. Cada humor
  pertence a um dos cinco grupos (horrível a incrível), que definem o valor
  usado nas médias e no gráfico. Vários humores podem dividir o mesmo grupo.
- **Atividades personalizáveis** com 42 ícones vetoriais.
- **Estatísticas** do mês: sequência de dias, média, gráfico de linha,
  contagem por humor e ranking de atividades.
- **Calendário** com a carinha do humor médio de cada dia.
- **Ano em pixels**: o ano inteiro numa grade, um quadradinho por dia.
- **Metas semanais** por atividade, com progresso e sequência de semanas.
- **Lembrete diário** por notificação do navegador.
- **Backup** em JSON, exportar e importar.
- **PWA**: instalável, com ícone na tela inicial e funcionamento offline.
- **Rota das Estações**: capítulo semanal que mostra presença e pausas sem
  punir dias não registrados.
- **Temas claro, escuro e automático**, respeitando a preferência do aparelho.
- **Gamificação acolhedora**: XP e marcos reconhecem o ato de refletir, sem
  premiar um humor como melhor que outro.

## Rodando no computador

No Windows, dê um duplo clique em `iniciar.bat`. Ou, de qualquer terminal:

```bash
python tools/servidor.py
```

Abra `http://localhost:8123`. Em `localhost` o navegador considera a origem
segura, então o service worker registra e o app fica instalável (no Chrome,
ícone de instalar na barra de endereço, ou o botão "Instalar na tela inicial"
dentro da aba Mais).

O `iniciar.bat` mantém uma janela de controle visível. Pressione `Ctrl+C`
nessa janela para encerrar o servidor; o socket é fechado e a janela continua
aberta para mostrar o resultado. Ao iniciar novamente, qualquer processo antigo
que ainda esteja escutando na porta escolhida é encerrado antes da nova subida.

Como este projeto é um PWA offline, o navegador pode continuar mostrando uma
versão em cache mesmo depois que o servidor foi encerrado. Isso não significa
que a porta ainda esteja aberta; uma atualização forçada sem o servidor exibe
a falha de conexão.

Ao subir, o servidor **sincroniza sozinho** os arquivos do app para dentro do
projeto Android, de modo que o APK nunca fique com uma versão velha. Isso
aparece na primeira linha do console:

```
Android/APK: 2 arquivo(s) atualizado(s)
```

A sincronização é incremental — só copia o que mudou — e leva menos de meio
segundo quando não há nada novo. Os ícones do launcher, que são mais caros de
gerar, só são refeitos quando `tools/gerar-icones.py` muda. Se a pasta
`android/` não existir ou algo falhar, o servidor sobe do mesmo jeito e apenas
registra o aviso. Para pular o passo:

```bash
python tools/servidor.py --sem-sync
```

### Inspeção visual automatizada

No Windows, gere uma matriz de capturas dos temas claro/escuro e dos estados
Início, Você e novo registro com Chrome ou Edge em modo headless:

```powershell
powershell -ExecutionPolicy Bypass -File tools\inspecionar-visual.ps1
```

As imagens e o relatório JSON são gravados em `visual-report/`. Use
`-OutputDirectory`, `-BrowserPath` ou `-Url` para personalizar a execução.

## Abrindo no celular pela mesma rede Wi-Fi

O servidor já escuta em todas as interfaces. Ao iniciar, ele imprime o
endereço da rede local, algo como:

```
Neste computador:   http://localhost:8123
No celular (Wi-Fi): http://192.168.0.10:8123
```

Digite o endereço da rede no navegador do celular. O computador e o celular
precisam estar na mesma rede.

Se não abrir, o firewall do Windows pode estar bloqueando. Libere a porta uma
vez, num PowerShell **como administrador**:

```powershell
New-NetFirewallRule -DisplayName "diares 8123" -Direction Inbound -Protocol TCP -LocalPort 8123 -Action Allow
```

### Por que por HTTP o app não instala no celular

Navegadores só registram service worker em "origem segura": `localhost` ou
HTTPS. Um IP de rede por HTTP simples não conta. Por isso, ao abrir pelo IP,
o app funciona normalmente mas o próprio diares avisa, na aba Mais, que
instalação e modo offline estão indisponíveis ali.

Três saídas, da mais simples à mais completa:

**1. iPhone (Safari):** não precisa de nada. Safari permite "Adicionar à Tela
de Início" mesmo por HTTP. Você ganha o ícone e a tela cheia; só não fica
disponível offline.

**2. Android (Chrome), caminho rápido:** marque a origem como confiável no
próprio Chrome do celular. Abra `chrome://flags`, procure
*Insecure origins treated as secure*, ative e adicione o endereço exato
(`http://192.168.0.10:8123`). Reinicie o Chrome. A partir daí o service
worker registra e o "Instalar app" aparece.

**3. HTTPS de verdade (qualquer aparelho):**

```bash
python tools/servidor.py 8443 --https
```

O servidor gera um certificado autoassinado válido para o IP atual da sua
máquina (em `tools/cert/`). Acesse `https://SEU_IP:8443` no celular. Como o
certificado não é de uma autoridade conhecida, o navegador avisa. Para o
service worker funcionar de fato, o certificado precisa ser **confiado** no
aparelho, não só dispensado: envie `tools/cert/cert.pem` para o celular e
instale em Ajustes → Segurança → Instalar certificado (Android) ou
Ajustes → Geral → Sobre → Confiança em certificados (iOS).

## Gerando o APK

O projeto Android já está montado em `android/`. Ele empacota o app numa
WebView, mas sem usar `file://`: os arquivos são servidos pelo
`WebViewAssetLoader` a partir de `https://appassets.androidplatform.net/`, o
que dá ao app uma origem segura de verdade — `localStorage` estável e service
worker funcionando dentro do APK. O app **não pede nenhuma permissão**, nem
INTERNET: roda inteiramente offline.

Os assets são sincronizados automaticamente toda vez que você roda o sistema
(veja acima), então na prática não é preciso fazer nada. Se quiser forçar na
mão, sem subir o servidor:

```bash
python tools/preparar-apk.py
```

Aceita `--assets` (só copia os arquivos web, sem mexer nos ícones), `--forcar`
(regera os ícones mesmo já estando atualizados) e `--silencioso` (imprime só
uma linha de resumo).

### Pelo Android Studio

1. *File → Open* e escolha a pasta `android/` (não a raiz do projeto).
2. Espere o **Gradle Sync** terminar na primeira abertura. Ele cria o wrapper
   e baixa o que falta; leva alguns minutos.
3. *Build → Build App Bundle(s) / APK(s) → Build APK(s)*.
4. Ao terminar, aparece um balão no canto inferior direito com o link
   **locate** — ele abre a pasta do APK.

O APK sai em `android/app/build/outputs/apk/debug/app-debug.apk`.

Para instalar direto num aparelho conectado por USB, com a depuração USB
ativada, use *Run → Run 'app'* (ícone de play) em vez de Build.

### Pela linha de comando

Não precisa de JDK separado: dá para usar o que vem com o Android Studio.

```powershell
$env:JAVA_HOME = "C:\Program Files\Android\Android Studio\jbr"
cd android
.\gradlew.bat assembleDebug
```

Para instalar num aparelho conectado:

```powershell
C:\Users\SEU_USUARIO\AppData\Local\Android\Sdk\platform-tools\adb.exe install -r app\build\outputs\apk\debug\app-debug.apk
```

Sem cabo, é só copiar o `.apk` para o celular (Drive, WhatsApp, USB) e abrir o
arquivo por lá; o Android pede para autorizar a instalação de fontes
desconhecidas para o app que estiver abrindo o arquivo.

### O APK é de debug

Ele é assinado com o certificado de debug do Android, que basta para instalar
e usar no seu próprio aparelho. Para publicar na Play Store seria preciso
gerar uma chave própria e um build de release
(*Build → Generate Signed Bundle / APK*).

### Alternativa sem instalar nada

Se você hospedar o app numa URL HTTPS pública (GitHub Pages, Netlify, Vercel —
é só um site estático), o [PWABuilder](https://www.pwabuilder.com) gera um APK
assinado a partir do endereço, sem nenhuma ferramenta local.

## Atualizando o app

O service worker serve os arquivos do cache primeiro e revalida em segundo
plano — é o que faz o app abrir instantâneo e funcionar offline, mas significa
que uma alteração só aparece no recarregamento seguinte. Ao mexer no código,
suba a constante `VERSAO` no topo de `sw.js`:

```js
const VERSAO = 'diares-v13';
```

Isso cria um cache novo, o pré-carregamento roda de novo e o cache antigo é
apagado sozinho na ativação. Sem subir a versão, o app pode continuar
carregando os arquivos velhos indefinidamente.

## Estrutura

```
iniciar.bat             sobe o sistema no Windows (duplo clique)
index.html              telas e overlays
style.css               sistema visual responsivo, temas claro/escuro e animações
app.js                  toda a lógica e o estado
sw.js                   service worker (cache offline)
manifest.webmanifest    metadados do PWA
icons/                  ícones gerados (PNG + favicon)
tools/servidor.py       servidor local, HTTP ou HTTPS; sincroniza o APK ao subir
tools/gerar-icones.py   gera os PNGs do app
tools/preparar-apk.py   sincroniza assets e ícones do Android
android/                projeto Android (WebView)
```

## Backup

O backup exportado é um JSON com entradas, humores, atividades, metas e a
configuração do lembrete. A importação aceita também os formatos antigos
(lista pura de entradas e o formato sem humores) e nunca duplica: entradas já
existentes são ignoradas pelo id.
