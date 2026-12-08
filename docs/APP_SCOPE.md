# Alcance y estado de Cuba 3D

## Flujo disponible
1. Crear fichas por provincia, municipio, barrio y categoría.
2. Adjuntar fotografías de referencia y modelos 3D locales.
3. Abrir modelos GLB en el visor táctil, girarlos y acercarlos.
4. Registrar observaciones y cambiar el estado de revisión.
5. Descargar el modelo original.

## Almacenamiento local
- Metadatos: localStorage.
- Modelos y fotografías: IndexedDB.
- El Service Worker administra archivos de la aplicación. Al activar una versión nueva, elimina únicamente cachés anteriores con prefijo cuba3d-shell-. No elimina las fichas ni los archivos de IndexedDB.
- Si se borran los datos del sitio o del navegador, los datos locales pueden perderse. La versión 1.0.2 incorpora exportación y restauración manual en JSON, con límite de 25 MB por respaldo; no hay respaldo automático en la nube.

## Copias de seguridad
- Exporta fichas, fotografías y modelos adjuntos en un archivo JSON.
- Restaurar añade las fichas al catálogo actual; no sustituye ni borra las existentes.
- Límite de 25 MB por archivo de respaldo para limitar consumo de memoria en móviles.

## Copias de seguridad
- Exporta las fichas, fotografías y modelos adjuntos en un archivo JSON.
- La restauración agrega las fichas al catálogo existente y no borra las anteriores.
- Límite de 25 MB por archivo para reducir el consumo de memoria en teléfonos modestos.

## Actualizaciones
- El botón Actualizar consulta app-version.json sin caché y pide al Service Worker descargar y sustituir los archivos del shell.
- El botón envía al Service Worker una orden para descargar los archivos del shell desde la red y sustituir la caché; después recarga la app. Si llega un Service Worker nuevo, también puede activarlo.
- El campo version de app-version.json debe incrementarse en cada publicación.
- La actualización no cambia la clave de datos ni borra IndexedDB/localStorage.
- Requiere HTTPS y conexión para descargar archivos.
- Es una PWA; no instala APK silenciosamente.

## Pendientes y límites
- El visor usa @google/model-viewer desde jsDelivr. La primera carga del visor requiere internet; después el Service Worker conserva en caché la biblioteca del visor para usos posteriores sin conexión.
- Solo se aceptan archivos GLB autocontenidos, con límite de 40 MB por archivo. Se recomiendan modelos bastante más ligeros para teléfonos modestos.
- Sin API, sincronización entre dispositivos ni respaldo remoto.
- No se ha ejecutado una prueba física en el teléfono Android objetivo.
- Investigar recursos y licencias antes de producir cada asset según RESEARCH_FIRST_POLICY.md.
