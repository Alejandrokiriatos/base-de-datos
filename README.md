# Cuba 3D — biblioteca y revisión de arquitectura

PWA móvil para catalogar referencias de edificios cubanos, adjuntar modelos GLB, revisarlos en un visor 3D y registrar correcciones.

## Funciones
- Catálogo local con ubicación, categoría, descripción, observaciones y estado.
- Fotografías y modelos almacenados en IndexedDB; metadatos en localStorage.
- Visor GLB con controles táctiles mediante @google/model-viewer 4.1.0 (Apache-2.0), cargado desde jsDelivr la primera vez y conservado en caché para usos posteriores sin conexión.
- Descarga del modelo original.
- Copia de seguridad y restauración de fichas, fotografías y modelos adjuntos (límite de 25 MB por respaldo).
- Filtros y estados de revisión.
- PWA instalable con icono SVG y shell offline mediante Service Worker.
- Botón para comprobar y aplicar nuevas versiones.
- Las actualizaciones del shell no borran localStorage ni IndexedDB.

## Publicación gratuita
Está preparado un flujo de despliegue con GitHub Pages mediante GitHub Actions. Para activarlo, el propietario debe entrar en Settings → Pages y seleccionar GitHub Actions como fuente. El alojamiento está sujeto a las condiciones y cuotas vigentes de GitHub; no requiere servidor propio ni base de datos de pago. No se promete disponibilidad ilimitada ni que los servicios externos sean gratuitos para siempre.

Para publicar una actualización: modificar los archivos, incrementar el campo version en app-version.json y publicar los cambios en la rama configurada para GitHub Pages. La aplicación comprobará la versión cuando el usuario pulse Actualizar. El Service Worker descargará los archivos del shell y los pondrá en caché antes de recargar. Hace falta conexión para descargar los archivos nuevos. Esta entrega es una PWA, no un APK.

## Protección de datos y limitaciones
Los recursos se guardan en el almacenamiento del navegador. Borrar los datos del sitio, desinstalar el navegador o perder el dispositivo puede eliminar la biblioteca. La copia de seguridad se descarga manualmente como archivo JSON; guárdala fuera del teléfono. El límite por respaldo es 25 MB para proteger la memoria del móvil.
Esta versión admite modelos GLB autocontenidos de hasta 40 MB; se recomienda mantenerlos mucho más ligeros para móviles modestos. GLTF no se acepta directamente: hay que convertirlo a GLB.
El visor requiere conexión la primera vez. El catálogo y la interfaz principal pueden funcionar sin conexión después de su primera carga.
No se ha validado todavía el rendimiento físico en el teléfono Android objetivo.

## Cómo probar
Sirve la carpeta por HTTPS o localhost. Abrir index.html directamente como archivo no habilita instalación PWA ni Service Worker.

Antes de producir cualquier edificio, estructura, objeto o textura, buscar alternativas reutilizables, revisar licencias y documentar la decisión. Ver RESEARCH_FIRST_POLICY.md.


## Modelos de prueba incluidos en la versión 1.0.3
Al abrir la aplicación con conexión por primera vez, se incorporan automáticamente tres archivos GLB pequeños a la biblioteca local para comprobar la carga, giro, zoom y descarga del visor: una casa baja, una casa de dos plantas y una tienda de esquina. Proceden de **Low Poly City Kit**, de Kayque Rotondo, y están publicados bajo **CC0 1.0**. Cada archivo ocupa aproximadamente 43–47 KB y tiene entre 564 y 652 triángulos.

**Aviso de fidelidad:** son modelos genéricos de un paquete brasileño, incluidos exclusivamente como bases técnicas para probar el visor y estudiar adaptaciones. No representan edificios cubanos reales ni deben aprobarse como modelos de Wajay. La arquitectura cubana específica se modelará/adaptará después de investigar referencias y validar cada fachada con fotografías reales.

Fuente y licencia: https://github.com/kayquer/kit-cidade-lowpoly · CC0 1.0. Atribución voluntaria: Kayque Rotondo.
