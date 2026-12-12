@echo off
cd /d "%~dp0"
echo Sincronizando niveis com o painel online...
node src/sync-online.mjs %*
pause
