#!/bin/bash
# Abre el recorrido en Chrome a pantalla completa, con el audio ya habilitado.
# Arranca en la portada (la galeria de los diez): se empieza con el boton o con una flecha.
cd "$(dirname "$0")"
FILE="file://$(pwd)/presentacion/index.html"
if [ -d "/Applications/Google Chrome.app" ]; then
  open -a "Google Chrome" --args --autoplay-policy=no-user-gesture-required --start-fullscreen --user-data-dir="$TMPDIR/toyp-ceremonia" "$FILE"
else
  open "$FILE"
fi
