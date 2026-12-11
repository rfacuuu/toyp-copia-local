@echo off
rem Abre el recorrido en Chrome a pantalla completa, con el audio ya habilitado.
rem Arranca en la portada (la galeria de los diez): se empieza con el boton o con una flecha.
rem Si no encuentra Chrome usa Edge, y si no, el navegador por defecto.
set "URL=%~dp0presentacion\index.html"
set "FILEURL=file:///%URL:\=/%"
set "PROFILE=%TEMP%\toyp-ceremonia"

set "CHROME=%ProgramFiles%\Google\Chrome\Application\chrome.exe"
if not exist "%CHROME%" set "CHROME=%ProgramFiles(x86)%\Google\Chrome\Application\chrome.exe"
if not exist "%CHROME%" set "CHROME=%LocalAppData%\Google\Chrome\Application\chrome.exe"

if exist "%CHROME%" (
  start "" "%CHROME%" --autoplay-policy=no-user-gesture-required --start-fullscreen --no-first-run --no-default-browser-check --user-data-dir="%PROFILE%" "%FILEURL%"
  goto :eof
)

set "EDGE=%ProgramFiles(x86)%\Microsoft\Edge\Application\msedge.exe"
if not exist "%EDGE%" set "EDGE=%ProgramFiles%\Microsoft\Edge\Application\msedge.exe"
if exist "%EDGE%" (
  start "" "%EDGE%" --autoplay-policy=no-user-gesture-required --start-fullscreen --no-first-run --no-default-browser-check --user-data-dir="%PROFILE%" "%FILEURL%"
  goto :eof
)

rem Ultimo recurso: el navegador por defecto. Ahi hace falta un clic en la portada.
start "" "%~dp0presentacion\index.html"
