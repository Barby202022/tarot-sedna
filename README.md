# Tarot Sedna

Web estática (HTML, CSS y JS sin dependencias) para vender lecturas de tarot con Mercado Pago.

## Cobrar con Mercado Pago

1. En tu cuenta de Mercado Pago creá un **link de pago** por servicio (Tu negocio → Cobrar → Link de pago):
   - Sesión de 1 hora: $25.000
   - 1 pregunta: $5.000
   - 2 preguntas: $8.000
   - 3 preguntas: $12.000
2. Pegá cada link en `config.js`, en `mpLinks`.
3. Guardá y subí el cambio (ver abajo). El botón de ese servicio pasa a decir **Pagar con Mercado Pago**.

Mientras un link esté vacío, el botón abre WhatsApp con el mensaje armado, así la web funciona desde el primer día.

> En `config.js` van solo links públicos. Nunca pegues claves, tokens ni credenciales de Mercado Pago en este repositorio.

## Cambiar textos, precios o contacto

- Textos y precios: `index.html` (los precios están en las tarjetas, en el bloque `ld+json` para Google y en `data-price` de cada botón).
- WhatsApp, Instagram, email, alias y testimonios: `config.js`.
- Colores y tipografías: variables al comienzo de `styles.css`.

## Publicar con GitHub Pages

1. Subí estos archivos a un repositorio de GitHub.
2. Settings → Pages → Source: **Deploy from a branch** → branch `main`, carpeta `/ (root)` → Save.
3. En un par de minutos queda en `https://TU-USUARIO.github.io/NOMBRE-DEL-REPO/`.
4. Cada cambio que subas a `main` se publica solo.

Después de publicar, poné esa dirección completa en el link de la bio de Instagram y reemplazá en `index.html` la línea `og:image` por la dirección absoluta (`https://TU-USUARIO.github.io/NOMBRE-DEL-REPO/og.png`) para que se vea la imagen al compartir.

## Dominio propio (opcional)

Podés conectar un dominio (por ejemplo `tarotsedna.com.ar`) desde Settings → Pages → Custom domain.
