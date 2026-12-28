# Zapla Studio · sitio web

Página de Zapla Studio: páginas web para negocios chicos.

- Sitio estático (HTML + CSS, sin build). Se publica con GitHub Pages desde `main`.
- Número de WhatsApp: constante `WHATSAPP` al final de `index.html`.
- Inglés: botón EN/ES; las traducciones están en el objeto `EN` del script.
- Logos en `assets/`.

## App de viaje de muestra (`japon/`)

Demo para mostrar a clientes, en `zaplastudio.com/japon/`. Viaje, personas y reservas inventados.

- `app.js`: datos del viaje arriba de todo y la lógica. `escenas.js`: dibujos en SVG. `estilo.css`: estilos.
- Se instala como app desde el navegador y abre sin señal (`sw.js`). Al cambiar archivos, subir el número de `CACHE`.
- Las fechas se corren solas a la próxima temporada de cerezos.
