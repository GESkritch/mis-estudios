<img src="assets/icon.svg" width="64" height="64" alt="">

# Mis Estudios

App de estudios para el celular: horario, materias, apuntes, calificaciones y nota necesaria, asistencia, tareas y pruebas, tarjetas de repaso, reloj de estudio, colores y respaldo.

No tiene dependencias. Abre `index.html` en un navegador, o publica la carpeta en un hosting con HTTPS para instalarla en el celular (funciona sin internet).

Los datos se guardan solo en el navegador de cada persona.

- **Web:** https://geskritch.github.io/mis-estudios/
- **iPhone:** abrir el enlace en Safari, **Compartir → Agregar a pantalla de inicio**. Las actualizaciones llegan solas.

## Respaldo automático (opcional)
En **Ajustes → Respaldo automático** se conecta un repositorio privado de GitHub con un código limitado a ese repositorio. La copia sube cifrada (AES-GCM).

## Para quien la modifique
- Subir `VERSION` en `index.html` en cada cambio: la app abierta la compara con la publicada y se recarga sola.
- Los datos viven en `localStorage`. Las listas nuevas se agregan a `LISTS`; nunca se renombran ni se quitan campos, para que los respaldos antiguos sigan sirviendo.
- En la app instalada en iPhone no se puede descargar ni abrir un archivo sin que la pantalla quede atascada (error 290847 de WebKit). Por eso los avisos pasan por `calendario.html`, que se abre en Safari.

## Versiones
- **1.6:** con dos pestañas abiertas los minutos de estudio no se anotan dos veces, y al sincronizar se conservan los datos que agregue una versión más nueva.
- **1.5:** nota necesaria según tu meta, asistencia, tarjetas de repaso, reloj de estudio, cuenta regresiva, semana completa, repasos antes de una prueba, archivar semestres y deshacer. Recupera datos dañados, avisa si el respaldo falla y se actualiza sola aunque no se cierre.
- **1.4:** próximos días con avisos configurables (calendario del iPhone), notas generales, contactos y documentos.
- **1.3:** restaurar un respaldo ya no recupera cosas borradas.
- **1.2:** respaldo automático cifrado.
- **1.1:** nuevo diseño con colores, menú Más, editor a pantalla completa.
- **1.0:** primera versión.
