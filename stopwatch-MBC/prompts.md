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
```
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

---

## 7. prompt activo

Modifica los ficheros existentes index.html, styles.css y script.js.
NO crees ficheros nuevos. NO elimines funcionalidad que ya existe.

LO QUE YA EXISTE Y DEBE MANTENERSE:
- Pantalla con fondo azul claro (#E8EAFF), borde redondeado 16px, borde oscuro 3px
- Tiempo en formato HH:MM:SS con milisegundos (000) abajo a la derecha
- Fuente muy grande, negra, sans-serif bold
- Botón "Start" verde (#2ECC40): arranca y pausa el cronómetro
- Botón "Clear" rojo (#FF4136): detiene y resetea a 00:08:00
- Tiempo inicial: 00:08:00 (cuenta atrás)
- Al llegar a cero: se detiene y la pantalla parpadea en rojo
- Fondo blanco, todo centrado vertical y horizontalmente

NUEVO — AÑADIR SIN ROMPER LO ANTERIOR:

1. TIEMPO PERSONALIZADO
   - Botones "+" y "-" para ajustar minutos y segundos
   - Botón "Set" que fija ese tiempo como nuevo punto de inicio
   - El botón "Clear" resetea siempre al último tiempo fijado con Set

2. EASTER EGG — 3 MINUTOS
   - Si el usuario fija exactamente 3:00 con Set,
     aparece un botón extra con el texto:
     "¿No irás a hacerte un huevo pasado por agua? 🥚"
   - El botón desaparece si se cambia a otro tiempo

3. BOTÓN RESET VERDE
   - Un tercer botón verde para volver al tiempo personalizado
     sin necesidad de pulsar Set de nuevo