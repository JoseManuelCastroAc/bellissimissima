# Bubu bellissimissima ♥

Una página estática para escuchar el MP3 adjunto y seguir los 50 pares de letra en español e italiano. La reproducción empieza al presionar el botón. Puedes hacer clic en la barra de progreso para cambiar de posición. Al inicio y al final puedes abrir **Ver letra completa** debajo de la dedicatoria y seleccionar un verso.

## Abrir la página

Abre `index.html` en tu navegador y mantén los demás archivos en sus carpetas.

Si prefieres probarla con un servidor local, abre una terminal en esa carpeta, ejecuta `python -m http.server 8000` y entra a `http://localhost:8000`.

## Imágenes sincronizadas

Las cuatro ilustraciones de `assets/imagenes/` cambian con la posición del audio. Antes del primer verso se muestra la luna. La última ilustración queda visible al finalizar.

| Archivo | Desde | Hasta |
| --- | --- | --- |
| `i_1.jpg` | 00:00.14 | 00:40.87 |
| `i_2.jpg` | 00:40.87 | 01:08.95 |
| `i_3.jpg` | 01:08.95 | 01:37.27 |
| `i_4.jpg` | 01:37.27 | 02:37.536 |

## Publicar como web estática

En un repositorio público de GitHub, sube el contenido de la carpeta `bellissimissima` a la raíz de la rama principal. En **Settings → Pages**, selecciona **Deploy from a branch**, la rama principal y **/ (root)**. Una vez que GitHub Pages muestre la URL, puedes abrirla desde el celular o la computadora. [Guía de GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Archivos

- `index.html` contiene la página y el elemento de audio.
- `styles.css` controla el diseño adaptable y la vista de letra completa.
- `script.js` contiene los 50 pares del JSON y actualiza la letra según el tiempo del MP3.
- `assets/bellissimissima.mp3` es el archivo original adjunto con un nombre corto.
- `assets/imagenes/i_1.jpg` a `i_4.jpg` son las cuatro ilustraciones del mapa.

Se conservaron las marcas del JSON. Si al escuchar detectas un desfase general, ajusta `SYNC_OFFSET_SECONDS` al inicio de `script.js`: un valor positivo retrasa la letra y uno negativo la adelanta.
