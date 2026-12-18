@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo =====================================
echo       AGROCAPACITA 3.0 - NEXT.JS
echo =====================================
if not exist .env.local (
  echo Arquivo .env.local nao encontrado.
  echo Copie .env.example para .env.local e configure os dados do Supabase.
  pause
  exit /b 1
)
if not exist node_modules (
  echo Instalando dependencias...
  call npm install
  if errorlevel 1 (echo Falha na instalacao.& pause & exit /b 1)
)
echo Iniciando servidor...
call npm run dev
pause
