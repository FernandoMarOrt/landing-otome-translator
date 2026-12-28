# Otome Translator — Landing

Landing page estática de **Otome Translator** (menú de juego, en español rioplatense) portada a un proyecto Astro.

## Requisitos

- Node.js 18.20.8 o superior (probado con Node 22)
- npm

## Cómo correr en desarrollo

```bash
npm install
npm run dev
```

Abrí la URL que imprime Astro (por defecto `http://localhost:4321/`).

## Cómo compilar

```bash
npm run build
```

La salida queda en `dist/`, con un único archivo autocontenido: `dist/index.html`.

### Vista previa del build

```bash
npm run preview
```

## Qué incluye

- `src/pages/index.astro`: la página completa (documento HTML, `lang="es"`, un solo `<h1>`, landmarks `header`/`main`/`footer`).
- `src/styles/global.css`: todos los estilos, importados desde la página y **inlineados en el build** gracias a `build.inlineStylesheets: 'always'`.
- El script de la página (botón «Copiar ruta del paquete» y atributos `data-*` de medición) va con `<script is:inline>` para que quede embebido en el HTML.

## Sin pedidos externos

La página **no hace ninguna petición externa**: no hay URLs `http://`/`https://`, ni CDN, ni fuentes remotas, ni analytics, ni imágenes remotas. Todo el CSS, el JS y los gráficos SVG viven dentro de `dist/index.html`, por lo que se puede abrir con doble clic (`file://`) sin servidor.

## Restricciones

- La página es un port fiel de `design/otome-translator-otome/03-menu-de-juego.html`; el contenido visible y las secciones se mantienen.
- Las animaciones (escena, pétalos, destellos, galleta) están en CSS y respetan `prefers-reduced-motion`.
