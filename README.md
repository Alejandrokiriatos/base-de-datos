# Cuba 3D Assets — aplicación de revisión

Aplicación móvil-first para organizar y revisar una biblioteca de modelos 3D de arquitectura cubana.

## Objetivo del MVP
- Crear fichas de edificios y estructuras.
- Registrar municipio, barrio, categoría y referencias fotográficas.
- Adjuntar modelos 3D locales (GLB/GLTF) como archivos de trabajo.
- Registrar observaciones y estado: pendiente, en revisión, cambios solicitados o aprobado.
- Mantener un catálogo local en el dispositivo.
- Preparar la futura sincronización con un servidor y un catálogo compartido.

## Estado actual
Primera base PWA: catálogo local, formularios y registro de revisiones. El visor 3D y la sincronización remota se incorporarán después de comparar motores, bibliotecas y servicios disponibles en el estudio de mercado. No se ha elegido ni integrado todavía un motor 3D.

## Cómo probar
Abre `index.html` en un navegador moderno. Para instalarla como PWA y probar el modo offline, sirve la carpeta por HTTPS o desde localhost.

## Regla obligatoria: investigar antes de crear
Antes de modelar o encargar cualquier edificio, estructura, objeto, textura o recurso:
1. Buscar modelos y paquetes existentes.
2. Revisar licencia, atribución, uso comercial y posibilidad de modificación.
3. Comparar calidad, formato, escala, nivel de detalle y compatibilidad móvil.
4. Documentar candidatos y decidir si se reutiliza, adapta o crea desde cero.
5. Solo entonces comenzar la producción, dejando constancia de por qué no sirve una alternativa existente cuando se descarte.

Ver [RESEARCH_FIRST_POLICY.md](RESEARCH_FIRST_POLICY.md).

## Estructura
- `index.html`: interfaz de la aplicación.
- `styles.css`: diseño adaptable a móviles.
- `app.js`: catálogo y flujo de revisión local.
- `manifest.webmanifest`: instalación PWA.
- `service-worker.js`: caché básica de la aplicación.
- `docs/`: metodología, estudio de mercado y decisiones técnicas.
