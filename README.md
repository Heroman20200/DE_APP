# DE_APP
App para hacer exámenes de preparación como Data Engineer de Google Cloud.

## Cómo funciona
- La app es una web instalable (PWA) en `docs/`, publicada con GitHub Pages. Funciona en Android, iPhone y ordenador, y sin conexión tras la primera visita.
- Los exámenes están en `docs/exams/` (un JSON por examen, del 1 al 16, sin mezclar). El formato está descrito en `docs/exams/FORMATO.md`.
- El progreso se guarda automáticamente en el dispositivo y la app vuelve a la misma pregunta al reabrirla.

Instalar en el móvil: abre la web y elige "Añadir a pantalla de inicio" (iPhone: Compartir > Añadir a pantalla de inicio).
