@echo off
setlocal
title diares - controle do servidor
REM Sobe o diares no computador. Os assets do projeto Android sao
REM sincronizados sozinhos, entao o APK nunca fica com uma versao velha.
REM
REM   iniciar.bat            http na porta 8123
REM   iniciar.bat 8080       http em outra porta
REM   iniciar.bat 8443 --https   https (necessario para instalar no celular)

cd /d "%~dp0"

echo Janela de controle do diares
echo Ao iniciar, qualquer processo antigo na mesma porta sera encerrado.
echo Use Ctrl+C para parar o servidor e liberar a porta.
echo.

where python >nul 2>&1
if errorlevel 1 (
    echo Python nao encontrado no PATH. Instale o Python e tente de novo.
    pause
    exit /b 1
)

python -u tools\servidor.py %*
set "DIARES_EXIT_CODE=%ERRORLEVEL%"

echo.
if not "%DIARES_EXIT_CODE%"=="0" (
    echo O servidor terminou com erro ^(codigo %DIARES_EXIT_CODE%^).
) else (
    echo O servidor esta parado e a porta foi liberada.
)
echo Esta janela permanecera aberta para controle.
pause
exit /b %DIARES_EXIT_CODE%
