# TOYP 2026 · copia local para la ceremonia

Sitio completo del TOYP 2026 de JCI Salta, armado para correr en la notebook del evento sin internet, sin instalar nada y sin permisos de administrador.

## Cómo bajarlo

1. Botón verde **Code** → **Download ZIP** (pesa unos 743 MB).
2. Descomprimir el ZIP.

O con git, si lo preferís:

```
git clone https://github.com/rfacuuu/toyp-copia-local.git
```

## Cómo abrirlo

Doble clic en **Abrir presentacion (Windows).bat**.

Abre Chrome (o Edge) a pantalla completa, con el audio ya habilitado, y el recorrido arranca solo en el paso 1. Si Windows muestra el cartel de "Windows protegió tu PC", elegir **Más información** → **Ejecutar de todas formas**.

Para ver el sitio completo con los testimonios: **Abrir sitio (Windows).bat**.

## El recorrido

28 pasos: la placa animada del premiado con los logos, su video, y la placa otra vez. Román va solo con su placa porque no tiene video.

- Flechas ← → para avanzar y volver.
- **F** pantalla completa.
- El botón **1×** cambia la velocidad (Mateo va a 1,25× por pedido de Guada).

## Cambiar la portada

Reemplazar `img/portada.jpg` por el archivo nuevo, con ese mismo nombre. La portada es la pantalla que se ve antes de arrancar; se toca en cualquier lado y empieza.

## Qué hay adentro

| Carpeta | Qué es |
|---|---|
| `presentacion/` | el recorrido de la ceremonia |
| `media/` | los nueve videos de los premiados |
| `ig/` | las placas animadas de cada premiado |
| `subs/` | los subtítulos embebidos (`cues.js`) |
| `img/` | logos, portada y sponsors |
| `assets/` | estilos, scripts y la lista de sponsors (`sponsors-data.js`) |

Para sumar o cambiar un sponsor: dejar el PNG en `img/` y agregar una línea en `assets/sponsors-data.js`.
