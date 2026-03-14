# prompts.md

## 0. Identidad del proyecto
- Ejercicio: Stopwatch — Cronómetro de cuenta atrás
- Máster: IA SDD
- Fecha de entrega: 2026-03-14
- Autor: MBC
- Chatbot usado: Claude (claude.ai) [cite: 2026-03-14]
- Nota: El prompt fue construido con ayuda de Claude para estructurar
  las secciones, extraer el diseño de la imagen `res/stopwatch.png` y
  definir el comportamiento. Se realizaron dos iteraciones: la primera generó el cronómetro base fijo en 8 minutos; la segunda añadió tiempo personalizado, easter egg y botón de reset.
  El código final fue generado por Cursor usando el prompt activo (sección 7).

---

## 1. Contexto del proyecto
- Nombre: Stopwatch MBC
- Descripción: Cronómetro de cuenta atrás como práctica de desarrollo frontend
- Usuario objetivo: Práctica personal
- Imagen de referencia del diseño: `res/stopwatch.png`

---

## 2. stack tecnológico
- HTML5 + CSS3 + JavaScript vanilla (sin frameworks)
- Sin dependencias externas ni librerías
- Ficheros: index.html, styles.css, script.js

---

## 3. reglas y convenciones
- Respetar exactamente los nombres de ficheros ya existentes (index.html, styles.css, script.js)
- El CSS va en styles.css (con s) — así está enlazado en el index.html
- Sin frameworks, sin npm, sin imports externos
- El diseño debe replicar la imagen ubicada en `res/stopwatch.png` de la carpeta raiz

---

## 4. estructura de archivos
```text
STOPWATCH-MBC/
  index.html
  styles.css
  script.js
  prompts.md
  res/
    stopwatch.png
```

---

## 5. funcionalidades
- [x] Mostrar tiempo en formato HH:MM:SS con milisegundos (000) en esquina inferior derecha
- [x] Botón "Start" (verde): arranca el cronómetro; si está corriendo actúa como Pause
- [x] Botón "Clear" (rojo): detiene y resetea el tiempo a 00:08:00
- [x] Tiempo inicial por defecto: 00:08:00 (cuenta atrás)
- [x] Al llegar a 00:00:000 se detiene solo y avisa visualmente (sin alert())
- [x] Tiempo personalizado con botones + y - y botón Set
- [x] Easter egg si se fijan exactamente 3 minutos
- [x] Botón verde de reset al tiempo personalizado
- [x] Fix: Clear y Reset hacen cosas distintas (Clear → 00:08:00, Reset → último Set)
- [x] Fix: Easter egg desaparece en tiempo real al cambiar +/- sin pulsar Set
- [x] Fix: .btn-small no se sobreescribe por .btn en CSS
- [x] Fix: presetSecPlus clampa en 99:59 en vez de wrappear

---

## 6. historial de decisiones

### Iteración 1 — Claude (claude.ai) [cite: 2026-03-14]
- Plantilla base: index.html y script.js vacíos, styles.css referenciado en index.html
- Diseño basado en imagen de referencia `res/stopwatch.png`
- Resultado: cronómetro funcional con Start, Pause, Clear y cuenta atrás fija en 00:08:00

### Iteración 2 — Cursor [cite: 2026-03-14]
- Añadido: tiempo personalizado con + / - y botón Set
- Añadido: easter egg para exactamente 3 minutos
- Añadido: botón verde de reset al tiempo personalizado

### Iteración 3 — Cursor [cite: 2026-03-14]
- Análisis de CodeRabbit PR #8: 6 issues detectados (2 mayores, 4 menores)
- Fix: clearTimer() ahora resetea siempre a DEFAULT (00:08:00), no delega en resetToSetTime()
- Fix: updateEggVisibility() extraída como función independiente, llamada desde renderPreset() y applySet()
- Fix: .btn-small usa selector compuesto .btn.btn-small para ganar especificidad sobre .btn
- Fix: presetSecPlus clampa en 99:59 en vez de hacer wrap a 99:00
- Fix: bloques de código en prompts.md añaden language tag (```text)

### Iteración 4 — Cursor [cite: 2026-03-14]
- Prompt sección 7 ejecutado: fixes CodeRabbit PR #8 en script.js, styles.css y prompts.md

---

## 7. prompt activo

Modifica los ficheros existentes script.js y styles.css.
NO crees ficheros nuevos. NO rompas funcionalidad existente.
Lee también el fichero .cursor/rules/cursorrules.mdc antes de escribir código.

LO QUE YA EXISTE Y DEBE MANTENERSE:
- Pantalla con fondo azul claro (#E8EAFF), borde redondeado 16px, borde oscuro 3px
- Tiempo en formato HH:MM:SS con milisegundos (000) abajo a la derecha
- Fuente muy grande, negra, sans-serif bold
- Botón "Start" verde (#2ECC40): arranca y pausa el cronómetro
- Botón "Clear" rojo (#FF4136): detiene y resetea a 00:08:00
- Tiempo inicial: 00:08:00 (cuenta atrás)
- Al llegar a cero: se detiene y la pantalla parpadea en rojo
- Fondo blanco, todo centrado vertical y horizontalmente
- Tiempo personalizado con + / - y botón Set
- Easter egg para exactamente 3 minutos
- Botón verde de reset al tiempo personalizado

FIXES A APLICAR (detectados por CodeRabbit en PR #8):

1. FIX CLEAR vs RESET (script.js)
   - clearTimer() debe resetear SIEMPRE a DEFAULT_SET_MS (00:08:00)
   - NO debe llamar a resetToSetTime()
   - resetToSetTime() se mantiene para el botón verde Reset

2. FIX EASTER EGG (script.js)
   - Extraer lógica de visibilidad a función: updateEggVisibility()
   - Llamarla desde renderPreset() para que se actualice con cada +/-
   - Llamarla también desde applySet()
   - El egg solo es visible si presetMin===3 && presetSec===0

3. FIX CSS ESPECIFICIDAD (styles.css)
   - Cambiar .btn-small por .btn.btn-small
   - O mover el bloque .btn-small después del bloque .btn

4. FIX CLAMPING (script.js)
   - En presetSecPlus: si presetSec===59 y presetMin===99, no hacer nada
   - No wrappear segundos a 0 cuando minutos ya están en el máximo

5. FIX MARKDOWN (prompts.md)
   - El bloque de estructura de carpetas debe usar ```text en vez de ```

---