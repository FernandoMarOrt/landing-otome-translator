# Prompt para Claude — mejorar la landing de Otome Translator

Adjuntá estos dos archivos (más `package.json` y `astro.config.mjs` si te los pide):

- `src/pages/index.astro` — el marcado de la página y su script inline (732 líneas)
- `src/styles/global.css` — todo el CSS (899 líneas)

No hace falta que le pases `dist/index.html`: es el resultado del build.

---

## Prompt listo para copiar

Estoy trabajando en la landing de **Otome Translator**, una app de escritorio para Windows (Python + Tkinter) que traduce juegos otome de Ren'Py al español. La landing es un proyecto **Astro** en `otome-translator-landing/`:

- `src/pages/index.astro`: HTML de una sola página + script inline
- `src/styles/global.css`: todo el CSS
- `astro.config.mjs`: salida estática y `inlineStylesheets: 'always'`

La página ya funciona: tiene un tema de **menú de juego otome** (escena de jardín crepuscular con luna en SVG, título con ornamento, menú vertical de juego, galleta mascota). Quiero que la mejores en jerarquía visual, espaciado, tipografía y animaciones.

### Reglas que NO podés romper

1. **Todo en castellano de España** (tú, puedes, elige, ordenador). Nada de voseo.
2. **Prohibido el punto y coma (;)** en el texto visible. **Evitá la coma (,** en prosa: usá frases cortas separadas por puntos. Solo se permite la coma decimal (`6,4 MB`).
3. La página es **autocontenida**: nada de URLs externas, ni fuentes remotas, ni CDNs, ni imágenes de la red. Todo el arte es CSS/SVG escrito a mano. No se usa arte del juego.
4. **Accesibilidad**: un solo `<h1>`, landmarks `header`/`main`/`footer`, contraste WCAG AA en todos los pares texto/fondo, `:focus-visible` visible, y **toda animación respeta `prefers-reduced-motion`** (con movimiento reducido la página se ve completa y estática).
5. **No cambies los enlaces de descarga**: `descargas/otome-translator.zip` (el programa) y `descargas/bewitching-sinners-es.json` (la traducción).
6. No inventes funciones. Los datos verificados son: 21.986 de 21.986 líneas traducidas, 100 %, 2.047 imágenes analizadas, 131 paneles de texto, 402 pruebas automáticas, paquete de 6,4 MB, motores TranslateGemma 12b local / llama3.1 8b local / Google Translate / DeepL solo por consola. Límites honestos: el menú principal del juego queda en inglés y los paneles translúcidos no se traducen.
7. El HTML y el CSS deben seguir siendo válidos y el build debe pasar con `npm run build`.

### Qué me gustaría mejorar

- **Jerarquía**: que el titular y los títulos de sección dominen. Que la página se lea en diagonal.
- **Organización**: el orden actual es héroe → cifras → qué es → cómo se instala → qué descargar → qué motor elegir → texto en imágenes → preguntas frecuentes → límites → cómo arrancar. Mejorá el agrupado y la alineación en rejilla. Que las dos tarjetas de descarga y la tabla de motores queden parejas.
- **Espaciado y ritmo**: que secciones respiren. Evitá bloques amontonados.
- **Tipografía**: tamaños y pesos consistentes. Buena legibilidad en móvil.
- **Animaciones**: que sean suaves y con intención. Aparición por scroll. Contadores de cifras. Parallax leve del héroe. Micro-interacciones en los botones y en el menú vertical. Sin exagerar.
- **Mensajes**: claros y concretos, sin relleno. Si un texto se puede acortar sin perder información, acortalalo.

### Cómo verificar tu trabajo

```bash
npm install
npm run build   # genera dist/index.html + dist/descargas/
npm run dev     # para mirar en vivo
```

Mirá la página a 1440 px y a 390 px de ancho. Sin scroll horizontal. Y probá con `prefers-reduced-motion: reduce`.

Devolveme los archivos completos modificados y un resumen breve de los cambios.
