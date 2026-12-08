# Alcance de la aplicación

## Usuarios y flujo principal
La aplicación está pensada para revisar modelos de arquitectura cubana desde un teléfono Android. El usuario podrá abrir la ficha de un edificio, observar el modelo, girarlo y acercarlo, compararlo con fotografías reales y enviar correcciones.

## Secciones previstas
1. **Biblioteca:** lista de edificios y estructuras por provincia, municipio, barrio y categoría.
2. **Ficha del recurso:** nombre, ubicación, descripción, fotografías de referencia, modelo, versión, autoría y licencia.
3. **Visor 3D:** rotación, zoom, encuadre, vistas y modo de comparación.
4. **Revisión:** comentarios, lista de correcciones, estado y aprobación del usuario.
5. **Historial:** versiones anteriores y cambios.
6. **Descargas:** descargar solo recursos aprobados y mantener caché local.
7. **Administración:** subir modelos, metadatos, referencias y publicar versiones.
8. **Sincronización:** API y almacenamiento de archivos separados de la base de datos.

## Restricciones de diseño
- Prioridad Android y pantallas pequeñas.
- Interfaz ligera y usable con conexión lenta.
- Catálogo y anotaciones locales primero.
- No descargar modelos grandes hasta que el usuario los solicite.
- Los archivos 3D y texturas no se guardarán como blobs dentro de la base de datos; la base guardará metadatos y referencias de almacenamiento.
- El motor del visor y el backend se elegirán tras el estudio comparativo.

## Fuera del primer prototipo
- Modelado 3D completo dentro del teléfono.
- Marketplace público y pagos.
- Colaboración multiusuario en tiempo real.
- Distribución automática de paquetes al juego final.
