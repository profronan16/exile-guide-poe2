@echo off
cd /d "%~dp0"
echo Iniciando janela sobreposta...
call npm.cmd run overlay
pause
