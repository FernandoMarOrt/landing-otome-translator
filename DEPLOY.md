# Publicar la landing (sitio estático)

Esta landing es **HTML estático**: `npm run build` deja todo en `dist/` (una página + la carpeta `descargas/` con el ZIP del programa y el JSON de la traducción). Cualquier hosting estático sirve; no necesita funciones de servidor ni base de datos.

```bash
npm install
npm run build
# resultado: dist/index.html + dist/descargas/otome-translator.zip + dist/descargas/bewitching-sinners-es.json
```

## Opción 1 — Vercel (ya configurada con `vercel.json`)

1. Creá una cuenta gratuita en vercel.com (plan **Hobby**).
2. Instalá la CLI y logueate:
   ```bash
   npm i -g vercel
   vercel login
   ```
3. Desde esta carpeta:
   ```bash
   vercel          # primera vez: crea el proyecto (aceptá los valores del vercel.json)
   vercel --prod   # publica en la URL pública
   ```
   Con el dashboard también sirve: subí la carpeta a un repo de GitHub y en Vercel hacé **Add New → Project** → importá el repo (detecta Astro; si pregunta, Build Command `npm run build`, Output `dist`).

Límites del plan Hobby: uso **no comercial**, ~100 GB de tráfico al mes. Para esta página (HTML de 36 KB + descargas) sobra de lejos.

## Opción 2 — Cloudflare Pages (sin límite de tráfico)

1. Cuenta gratuita en dash.cloudflare.com → **Workers & Pages → Create → Pages**.
2. Conectá el repo de GitHub del proyecto: Build command `npm run build`, Output directory `dist`.
3. O sin repo, subiendo la carpeta `dist` directamente (**Direct Upload**).

Ventaja: tráfico y ancho de banda ilimitados en el plan gratis.

## Opción 3 — GitHub Pages (si el proyecto vive en GitHub)

1. Subí el proyecto a un repo de GitHub.
2. En el repo: **Settings → Pages → Source: GitHub Actions** y usá el flujo oficial de Astro (o subí el contenido de `dist/` a la rama `gh-pages`).
3. La página queda en `https://<usuario>.github.io/<repo>/`.
   Los enlaces de descarga son relativos (`descargas/...`), así que funcionan igual en una subruta.

`.nojekyll` ya está en `public/` para que GitHub no procese la carpeta con Jekyll.

## Opción 4 — Netlify (también configurada con `netlify.toml`)

Conectás el repo y listo (`npm run build`, publica `dist`), o `npx netlify deploy --prod --dir=dist`.

## Notas

- Los dos archivos de `descargas/` son parte de `dist/`: al publicar, subí la carpeta `dist` completa, no solo `index.html`.
- El ZIP contiene solo el programa (requiere Python 3.11+ en la PC de destino); la traducción es el JSON aparte.
- La página no hace ninguna petición externa: sin fuentes, scripts ni analítica de terceros.
