#!/bin/bash
# Abre el recorrido en Chrome a pantalla completa, con el audio ya habilitado.
cd "$(dirname "$0")"
FILE="file://$(pwd)/presentacion/index.html?auto=1"
if [ -d "/Applications/Google Chrome.app" ]; then
  open -a "Google Chrome" --args --autoplay-policy=no-user-gesture-required --start-fullscreen --user-data-dir="$TMPDIR/toyp-ceremonia" "$FILE"
else
  open "${FILE%\?auto=1}"
fi
