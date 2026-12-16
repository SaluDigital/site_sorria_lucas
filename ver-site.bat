@echo off
rem Abre o site em um endereco local (como no servidor real). Feche esta janela para encerrar.
cd /d "%~dp0"
start "" http://localhost:8000/
python -m http.server 8000 --bind 127.0.0.1
