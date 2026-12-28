# Otome Translator — Landing

Landing page estática de **Otome Translator** (menú de juego, en español de España) portada a un proyecto Astro.

## Requisitos

- Node.js 18.20.8 o superior (probado con Node 22)
- npm

## Cómo correr en desarrollo

```bash
npm install
npm run dev
```

Abre la URL que imprime Astro (por defecto `http://localhost:4321/`).

## Cómo compilar

```bash
npm run build
```

La salida queda en `dist/`, con un único archivo autocontenido: `dist/index.html`, más `dist/descargas/` con el ZIP del programa y el JSON de la traducción.

### Vista previa del build

```bash
npm run preview
```

## Qué incluye

- `src/pages/index.astro`: la página completa (documento HTML, `lang="es"`, un solo `<h1>`, landmarks `header`/`main`/`footer`).
- `src/styles/global.css`: todos los estilos, importados desde la página y **inlineados en el build** gracias a `build.inlineStylesheets: 'always'`.
- El script de la página (contadores animados, revelado al hacer scroll, paralaje del escenario y atributos `data-*` de medición) va con `<script is:inline>` para que quede embebido en el HTML.

## Orden de la página

1. Portada (menú de juego).
2. Franja de cifras verificadas.
3. En 10 segundos: tres beneficios y glosario («En palabras simples»).
4. ¿Cómo se instala? (tres pasos).
5. Descargas (programa y traducción).
6. Motores (tabla comparativa).
7. Texto dentro de las imágenes.
8. Preguntas frecuentes.
9. Límites honestos.
10. Cómo arrancar (pie de página).

## Sin pedidos externos

La página **no hace ninguna petición externa**: no hay URLs `http://`/`https://`, ni CDN, ni fuentes remotas, ni analytics, ni imágenes remotas. Todo el CSS, el JS y los gráficos SVG viven dentro de `dist/index.html`, por lo que se puede abrir con doble clic (`file://`) sin servidor.

## Restricciones

- La página mantiene el tema de «menú de juego» otome: escena de jardín al atardecer, título con ornamento, menú vertical y galleta de mascota.
- Las animaciones (escena, pétalos, destellos, galleta, revelado, contadores, paralaje y cursor) respetan `prefers-reduced-motion`.
