---
name: prompt-en-bucle
description: Convierte un pedido de análisis profundo en un prompt estructurado en 4 cajas (Tarea, Método, Listón, Entregable), pregunta lo que falte, ejecuta el trabajo en bucle (planifica, construye, prueba, revisa con un árbitro adversarial, corrige, repite) hasta alcanzar la calidad pedida, y entrega el resultado en HTML con gráficos explicativos o en PDF listo para enviar a un cliente. Úsala SIEMPRE que el usuario pida un análisis, investigación, diagnóstico, informe, estrategia, comparativa, auditoría o cualquier entregable que requiera profundidad y trabajo bien hecho, aunque no mencione "prompt", "bucle" ni "skill". También cuando diga "hazlo a fondo", "que quede pulido", "para un cliente", "mejora este prompt" o "/prompt-en-bucle". No la uses para preguntas rápidas, ediciones triviales o tareas de una sola vuelta.
---

# Prompt en bucle

Esta skill existe porque un pedido profundo rara vez sale bien a la primera: el prompt queda difuso y el resultado se entrega sin que nadie lo cuestione. La solución tiene dos partes: (1) ordenar el pedido en 4 cajas para que no falte nada, y (2) trabajar en bucle con un árbitro que critica hasta que el resultado esté a la altura.

Habla con el usuario en su idioma (por defecto español).

## Las 4 cajas

Cada caja responde una pregunta. Detalle y ejemplo completo en `references/cuatro-cajas.md` (léelo la primera vez que uses la skill).

| Caja | Color | Pregunta | Contenido típico |
|---|---|---|---|
| TAREA | azul | ¿Qué quieres? | El objeto del trabajo, alcance, contexto, para quién |
| MÉTODO | morado | ¿Cómo trabaja? | Autonomía, el bucle, el árbitro adversarial, herramientas/MCP/skills a usar |
| LISTÓN | amarillo | ¿Qué nivel tiene que alcanzar? | Barra de calidad: "pulido, original, digno de X", estándares, tono |
| ENTREGABLE | verde | ¿Cuándo está acabado? | Formato final, qué archivos, cómo debe abrirse, qué queda prohibido (placeholders, prototipos) |

Un prompt flojo casi siempre tiene una caja vacía. Las más olvidadas son Listón y Entregable, y sin ellas no hay forma de saber cuándo parar.

## Flujo

### 1. Analizar el pedido
Reparte cada frase del pedido del usuario en su caja y detecta qué cajas están vacías o vagas. No inventes lo que falta: eso se pregunta.

### 2. Cargar lo fijo
Lee `references/defaults.md`. Contiene las instrucciones que el usuario quiere en todos sus prompts (por ejemplo "sin placeholders"). Aplícalas en la caja que corresponda sin preguntar. Si durante la conversación el usuario dice "esto quiero siempre" o repite la misma corrección dos veces, propón añadirlo a ese archivo y hazlo cuando confirme.

### 3. Hacer preguntas
Pregunta solo lo que cambia el resultado y no se puede deducir. Usa la herramienta de preguntas con opciones cuando exista; agrupa en una sola ronda (máximo 4-5 preguntas). Prioriza:
- **Entregable**: ¿es explicativo (HTML con gráficos), para un cliente (PDF), o un archivo/código? ¿Quién lo lee?
- **Listón**: ¿qué referencia de calidad? ¿qué sería un "no" rotundo?
- **Tarea**: datos, fuentes o restricciones que falten; alcance.
- **Método**: ¿hay herramientas, MCP o skills que deba usar? ¿cuántas vueltas máximo?

Si el usuario ya respondió algo en el mensaje, no lo repitas.

### 4. Mostrar el prompt ensamblado
Redáctalo como texto continuo y natural (no como lista de campos), con las 4 cajas fundidas, y muéstralo con las frases marcadas por caja (usa los emojis 🔵 Tarea, 🟣 Método, 🟡 Listón, 🟢 Entregable al inicio de cada bloque, o el HTML coloreado si el usuario lo quiere visual). Pide un OK rápido o ajustes. Si el usuario ha dicho "adelante" o la tarea es clara, sigue sin esperar.

El Método siempre incluye el bucle y el árbitro. Plantilla en `references/cuatro-cajas.md`.

### 5. Ejecutar el bucle
Registra las vueltas en una lista de tareas si hay una disponible.

1. **Planifica**: define criterios de éxito verificables a partir de Listón y Entregable.
2. **Construye** la primera versión.
3. **Prueba**: verifica lo verificable de verdad (abre el HTML, revisa cifras contra la fuente, renderiza el PDF y mira las páginas).
4. **Revisa con el árbitro**: lanza un subagente independiente (si hay herramienta de agentes) con el prompt de `references/arbitro.md`. Debe ser otra instancia sin tu contexto de autoría, porque quien construyó tiende a aprobar su propio trabajo. Si no hay subagentes, haz tú el papel con la pauta del archivo, adoptando deliberadamente la postura de atacar el resultado.
5. **Corrige** cada hallazgo del árbitro (o refuta por escrito con evidencia).
6. **Repite** hasta que el árbitro apruebe contra el Listón o se llegue al máximo de vueltas (por defecto 4). Si se agota el máximo, entrega y di claramente qué quedó pendiente.

Entre vueltas no molestes al usuario; reporta al final un resumen corto: cuántas vueltas, qué encontró el árbitro, qué cambió.

### 6. Entregar según el tipo de resultado

- **Explicativo / análisis / diagnóstico** → HTML de un solo archivo con gráficos explicativos (SVG en línea, sin dependencias externas para que abra offline). Parte de `assets/informe-template.html`. Reglas en `references/entrega-html-pdf.md`. Si hay datos, carga también la skill `dataviz` antes de dibujar gráficos.
- **Para un cliente o para enviar** → el mismo HTML debe imprimir bien: lo trae resuelto el template (A4, saltos de página, colores exactos). Genera el PDF con `scripts/html_to_pdf.py` y **revisa visualmente las páginas** antes de entregar; un PDF que corta un gráfico por la mitad no está terminado. Entrega ambos (HTML y PDF).
- **Código, archivos u otro formato** → lo que defina la caja Entregable.

Si no queda claro si es para cliente, pregúntalo en el paso 3: es la diferencia entre entregar un HTML o también un PDF.

Guarda los archivos en el directorio de trabajo del usuario y dile la ruta completa.

## Cuidado con
- No rellenes cajas con suposiciones: pregunta o marca la suposición explícitamente.
- No dejes que el árbitro apruebe con "se ve bien". Debe citar evidencia concreta (qué abrió, qué comprobó).
- El prompt final debe ser corto de leer. Cuatro cajas no significan cuatro párrafos largos.
- Textos del entregable con calidad de copywriter profesional si el usuario no indicó otro tono (está en los fijos).
