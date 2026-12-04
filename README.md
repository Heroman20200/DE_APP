# cert_app
App para practicar exámenes de certificación: Data Engineer de Google Cloud y AZ-104 de Microsoft Azure.

## Cómo funciona
- La app es una web instalable (PWA) en `docs/`, publicada con GitHub Pages. Funciona en Android, iPhone y ordenador, y sin conexión tras la primera visita.
- `docs/index.html` es la pantalla de inicio para elegir certificación.
- Cada certificación tiene su carpeta (`docs/data-engineer/`, `docs/az-104/`) con un `index.html` que solo define su configuración (nombre, color, nota mínima, dónde guarda el progreso) y sus exámenes en `exams/`. El código y los estilos son comunes, en `docs/app/`.
- El formato de los exámenes está en `exams/FORMATO.md` de cada certificación. AZ-104 admite además preguntas hotspot, arrastrar y soltar, ordenar pasos, series Sí/No y casos prácticos (`type`, `boxes`, `series`, `case`, `images`); la app las muestra en cualquier certificación.
- El progreso se guarda automáticamente en el dispositivo y la app vuelve a la misma pregunta al reabrirla. Con nombre de usuario, también en Firestore (Data Engineer en la colección `progress_gcp_de`, AZ-104 en `progress_az104`). Cada certificación guarda su propio progreso; el usuario es el mismo.

## Añadir una certificación
Copia `docs/az-104/` a una carpeta nueva, cambia la configuración de su `index.html` (claves de almacenamiento y colección distintas), añádela a `docs/index.html` y a `firestore.rules`.

Instalar en el móvil: abre la web y elige "Añadir a pantalla de inicio" (iPhone: Compartir > Añadir a pantalla de inicio).
