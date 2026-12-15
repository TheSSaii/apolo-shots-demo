# Apolo Shots — Demo web

Sitio de una página para **Apolo Shots**, coctelería de granizados, micheladas y shots con dos sedes en el área metropolitana de Medellín (Bello y Popular).

- **Demo publicada (GitHub Pages):** <https://thessaii.github.io/apolo-shots-demo/>
- **Repositorio:** <https://github.com/TheSSaii/apolo-shots-demo>
- **Stack:** React 19 + TypeScript + Vite + Tailwind CSS v4.

## Cómo correrlo

```bash
npm install
npm run dev
```

Build de producción:

```bash
npm run build
```

## Dónde se cambia todo

- `src/data/business.ts`: nombre, teléfono/WhatsApp, sedes, horarios, reseñas, carta completa y precios. Es la única fuente de verdad.
- `src/utils/whatsapp.ts`: construcción de enlaces `wa.me` con mensaje precargado.
- `src/components/`: secciones del sitio (hero, carta, sedes, reseñas, pedido).
- `public/images/`: material extraído de Google Maps (`logo.jpg`, `place-1..4.jpg`).

## Decisiones de esta demo

- Entrada con confirmación de mayoría de edad (+18) por sesión.
- La carta es la misma para las dos sedes.
- Los ítems sin precio publicado (jeringas y cócteles) se muestran como “Precio en tienda” / “Consultar”, sin inventar cifras.
- Estado abierto/cerrado calculado en vivo con la zona horaria de Bogotá.
- WhatsApp del negocio: `+57 300 667 6405` (tomado de la ficha de Google Maps).

## Despliegue demo

El proyecto ya trae `vercel.json` y `netlify.toml` con `X-Robots-Tag: noindex, nofollow` para que la demo de prospección no se indexe en Google. **Al pasar a producción, elimina ambos archivos** antes de publicar el dominio final.

- Vercel: `npx vercel` (preview) y `npx vercel --prod`.
- Netlify: `netlify deploy --build --prod` o arrastrar la carpeta `dist` en `app.netlify.com/drop`.
- Antes de enviar el link, cambia `og:image` por la URL absoluta del deploy (`https://tu-dominio/og.jpg`); WhatsApp no resuelve rutas relativas.

## Pendientes para modo producción

- Reemplazar fotos por material propio en alta resolución y comprimir a WebP.
- Confirmar precios de jeringas, cócteles y Four Loko, horarios de la sede Popular y vigencia de la sede Bello.
- Dominio real, `og:image` absoluta, JSON-LD `LocalBusiness` y política de tratamiento de datos (Ley 1581).
