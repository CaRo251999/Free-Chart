# Entrega en HTML y PDF

## HTML explicativo
Parte de `assets/informe-template.html` (copia, no lo edites in situ). Principios:

- **Un solo archivo**, CSS y SVG en línea, sin CDNs: tiene que abrir offline y convertirse a PDF sin esperar a red. Las fuentes son las del sistema salvo que el cliente aporte las suyas (en ese caso, incrústalas en base64).
- **Estructura**: portada, resumen ejecutivo (la conclusión primero), secciones con un mensaje por sección, recomendaciones/próximos pasos, anexos con metodología y fuentes.
- **Un gráfico por idea**, y el título del gráfico dice la conclusión ("Las ventas cayeron 18% por pérdida de recurrentes"), no el tema ("Ventas por mes"). Elige el tipo según el mensaje: comparación → barras; evolución → línea; proceso o causalidad → diagrama de flujo; composición → barras apiladas; prioridad → matriz 2x2. Todo gráfico lleva ejes etiquetados, unidades y la fuente.
- Los gráficos y diagramas son SVG en línea con `viewBox` para que escalen. Usa las variables de color del template; no pongas colores sueltos.
- Componentes del template: `.kpi` (cifra grande), `.callout` (hallazgo/alerta), `.figure` (gráfico con título y fuente), `.cols` (dos columnas), `.table`, `.timeline`.
- Si hay datos, carga la skill `dataviz` antes de dibujar.

## Para que el PDF no pierda formato
El template ya incluye las reglas; si las tocas, conserva estas:
- `@page { size: A4; margin: 0 }` y cada `.page` con su propio relleno, así el margen es consistente y los fondos llegan al borde.
- `-webkit-print-color-adjust: exact; print-color-adjust: exact;` o los fondos de color desaparecen.
- `break-inside: avoid` en `.figure`, `.kpi`, `.callout`, tablas y tarjetas; `break-before: page` en `.page`.
- Ancho fijo de página (210mm) para que la maqueta no se reordene al imprimir. Sin `100vh`, sin animaciones que dejen contenido invisible: en impresión todo debe estar en su estado final.
- Tamaño mínimo de texto 9.5pt; el contraste debe sobrevivir a impresión en gris.

## Generar el PDF
```bash
node scripts/html_to_pdf.mjs informe.html informe.pdf
```
Usa Chromium con Playwright (ya instalado en este entorno; si no, `npm i playwright`). Después **mira las páginas**: convierte a imagen (`pdftoppm -r 60 -png informe.pdf pagina`) y revísalas. Busca gráficos cortados, páginas casi vacías, texto desbordado y fondos que faltan. Corrige el HTML y regenera.

## Qué entregar
Ruta completa del HTML y del PDF, más 3 líneas: qué contiene, la conclusión principal y qué quedó pendiente o asumido.
