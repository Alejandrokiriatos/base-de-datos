# Estudio de mercado: recursos y paquetes 3D

**Corte inicial:** 8 de diciembre de 2026  
**Estado:** primera investigación completada; el inventario se ampliará por categoría antes de cada producción.  
**Objetivo:** reducir trabajo reutilizando modelos y paquetes existentes sin perder identidad arquitectónica cubana ni incumplir licencias.

## Conclusión ejecutiva

Sí existen recursos aprovechables, incluso algunos etiquetados explícitamente como arquitectura de La Habana. No conviene empezar todos los edificios desde cero. La estrategia recomendada es combinar:
- **Bases cubanas/Habaneras específicas** para blockout y adaptación.
- **Kits urbanos modulares GLB** para calles, casas genéricas, servicios y mobiliario.
- **Texturas CC0** para hormigón, yeso, ladrillo, madera, metal, tejas y desgaste.
- **Modelos originales** solo para edificios concretos que deban coincidir con fotos y referencias de Wajay/La Habana y no tengan una base suficientemente fiel.

Importante: que un recurso se pueda usar en un videojuego no significa que podamos revenderlo dentro de nuestro propio paquete de modelos. Esa diferencia será un filtro obligatorio.

## 1. Hallazgos de arquitectura cubana y La Habana

| Recurso | Qué ofrece | Formato / tamaño técnico conocido | Licencia / precaución | Evaluación |
|---|---|---|---|---|
| [Modular Havana Street – TRYFIELD (Sketchfab)](https://sketchfab.com/3d-models/modular-havana-street-low-poly-asset-kit-74f1e89642114d448168b2f0a1f1d56b) | Calle cubana low-poly modular, fachadas coloniales, talleres, almacenes, chozas, cercas y trazado vial. | GLTF/GLB; aprox. 7.1k triángulos en la escena. | CC Attribution; hay que conservar autoría y enlace. El creador indica texturas generadas con IA. | **Candidato prioritario para probar y adaptar.** No asumir que representa Wajay; sirve como base visual/ambiental, no como réplica fiel. |
| [Havana Cathedral Square / modelos etiquetados Havana (Sketchfab)](https://sketchfab.com/tags/havana) | Varios modelos relacionados con La Habana, entre ellos catedral, estadio, farola del Malecón y escenas/objetos. | Depende de cada modelo. | Cada modelo tiene su propia licencia y permisos. Revisar ficha individual. | Fuente para buscar puntos emblemáticos, no licencia global. |
| [Colección Havana – rionrise (Sketchfab)](https://sketchfab.com/rionrise/collections/havana-d1d05c93b3e846a3b9138f25e9b37116) | Colección de 34 modelos, incluye referencias como Casa Fundador (Cienfuegos), National Theatre of Cuba y Residential Building of Cuba. | Depende de cada modelo. | Revisar licencia/descarga de cada pieza. | Buena pista para localizar modelos cubanos concretos; no todos son La Habana ni necesariamente descargables. |
| [Havana Cuba 30km – Fab](https://www.fab.com/listings/20a8bd55-ae9b-4562-a102-9e5837a2f9ce) | Modelo de ciudad/entorno de La Habana con datos OSM, cobertura amplia. | Cinema 4D y FBX. | Licencia y precio se deben revisar en el listing antes de comprar o redistribuir. | Puede servir como referencia de volumen/escala, no como edificios detallados listos para el juego. |
| [Havana Cuba – city and urban (Fab)](https://www.fab.com/listings/40be4c0f-486d-4fab-be9b-800a96b41dbc) | Entorno urbano de La Habana basado en OSM; indica varios formatos, incluidos GLB/glTF. | Blender, 3ds Max, FBX, OBJ, GLB/glTF, USDZ según listing. | Condiciones y precio exactos pendientes de revisar. | Candidato para estudiar geometría urbana; no sustituye modelado de fachadas reconocibles. |
| [Havana Colonial Street Arcade House (Fab)](https://www.fab.com/listings/d45b4ea8-f275-47cf-8c03-f675de05750e) | Casa colonial de dos plantas, portal/arcada, paredes envejecidas, persianas y teja. | GLB, 40k triángulos, texturas PBR 2K. | Listing muestra licencia/precio a seleccionar; no asumir redistribución del archivo fuente. | Muy pertinente visualmente; verificar precio/licencia y posibilidad de adaptación antes de incorporarlo. |
| [Havana Colonial Street Corner Bodega (Fab)](https://www.fab.com/listings/0b2bb7f3-3799-4476-ba2d-80f172841f32) | Fachada comercial de esquina, madera, yeso envejecido y ventanas con persianas. | GLB, 40k triángulos, texturas PBR 2K. | Revisar licencia exacta. | Candidato visual para comercio colonial; necesita comparar con una bodega cubana real. |
| [Havana Colonial Street Theatre (Fab)](https://www.fab.com/listings/7315fe61-a0a7-499a-8c4a-58952ca2687a) | Edificio teatral colonial de dos plantas con arcos y molduras. | GLB, 40k triángulos, texturas PBR 2K. | Revisar licencia exacta. | Referencia para edificio histórico; no copiarlo como teatro real sin comprobar la arquitectura. |

**Lectura crítica:** los modelos de Fab descritos como “Havana” parecen representar un estilo colonial genérico inspirado en La Habana. No son automáticamente réplicas de edificios reales. Además, la licencia estándar de Fab permite incorporar y modificar assets en proyectos comerciales, pero prohíbe revender o redistribuir el asset individualmente. Eso puede impedir incluir el archivo original dentro de un paquete de assets que vendamos.

## 2. Kits urbanos reutilizables

| Fuente / paquete | Contenido | Formato / licencia | Uso recomendado |
|---|---|---|---|
| [Lowpoly.download – free pack](https://lowpoly.download/) | 197 modelos GLB; 47 edificios, 11 lotes decorados, 59 piezas de calles, 32 parques/paisaje, 27 variaciones y 21 escenas. | GLB; royalty-free para proyectos comerciales. No permite revender/redistribuir los modelos por separado. | Muy útil para prototipos, calles y composición rápida; adaptar colores, fachadas y proporciones. |
| [Low Poly City Kit – kkyqr (GitHub)](https://github.com/kayquer/kit-cidade-lowpoly) | 129 modelos en 14 categorías: viviendas, comercios, servicios, calles modulares, vehículos, mobiliario y vegetación brasileña. | GLB; CC0 1.0, permite uso comercial, modificación y redistribución. | Excelente base modular técnica. La arquitectura y vegetación brasileñas no deben presentarse como cubanas sin adaptación. |
| [Quaternius – Buildings Pack](https://quaternius.com/packs/buildings.html) | 9 edificios low-poly. | FBX, OBJ y Blend; CC0; pack publicado en 2019. | Reutilizable como base geométrica; habrá que convertir a GLB y modificar detalles. |
| [Kenney – biblioteca de assets](https://kenney.nl/assets) | Kits de edificios, ciudad, naturaleza, mobiliario, vehículos e interfaz. Ejemplo: Mini Market tiene 20 modelos 3D. | Los assets de sus páginas se publican como CC0, según su soporte oficial. | Muy útil para prototipos y objetos secundarios; revisar el contenido de cada pack. |
| [Poly Pizza – bundles](https://poly.pizza/bundles) | Packs como City Pack, City Kit de Kenney, naturaleza y paquetes de Quaternius. | Licencia depende del pack original; revisar cada recurso. | Buscador/colección para descubrir kits; no tratar la web como una licencia única. |
| [Low Poly City Kit – itch.io](https://kkyqr.itch.io/low-poly-city-kit) | El mismo kit urbano de 129 piezas GLB, con calles, edificios y vegetación. | CC0 1.0 según la ficha. | Otra vía de descarga; preferir el repositorio con documentación y créditos. |

## 3. Texturas y materiales

| Fuente | Qué aporta | Licencia | Uso recomendado |
|---|---|---|---|
| [Poly Haven – modelos](https://polyhaven.com/models) | Catálogo consultado: 522 modelos; 14 en arquitectura, 101 en naturaleza y categorías de mobiliario, iluminación, transporte e infraestructura. | Todos los assets de Poly Haven son CC0. | Modelos secundarios, árboles, objetos y materiales realistas. La sección arquitectura es pequeña para cubrir una ciudad cubana. |
| [Poly Haven – licencia](https://polyhaven.com/license) | Aclara uso comercial, modificación y redistribución. | CC0; no exige atribución, aunque la agradecen. | Fuente prioritaria para materiales y props que se integrarán en el paquete propio. |
| [ambientCG – licencia](https://docs.ambientcg.com/license/) | Materiales PBR, texturas, HDRI y algunos modelos. | CC0 1.0; permite uso comercial y redistribución. | Prioridad para yeso, hormigón, ladrillo, pavimento, madera, metal y desgaste. |
| [BlendKit (antes BlenderKit) – licencias](https://www.blendkit.com/docs/licenses/) | Biblioteca de modelos y materiales dentro de Blender. | Royalty Free y CC0. La licencia Royalty Free permite uso comercial, pero prohíbe revender el modelo como modelo o asset pack. | Útil para crear escenas y proyectos finales; seleccionar CC0 si queremos redistribuir el archivo dentro de nuestra propia biblioteca. |

## 4. Mercados y bibliotecas con licencias por recurso

- [Sketchfab Download API](https://sketchfab.com/developers/download-api): ofrece más de un millón de modelos descargables en GLB/glTF/USDZ. Para descargar mediante API, los usuarios deben autenticarse; la aplicación debe mostrar licencia, autor y enlace de cada modelo. No se puede tratar todo Sketchfab como CC0.
- [Fab – EULA](https://www.fab.com/eula?lang=es-es): la licencia estándar permite uso comercial y modificación dentro de proyectos, pero no redistribuir el asset individual por separado. Adecuada para assets integrados en el juego final; no necesariamente para vender nuestra biblioteca de modelos fuente.
- [Godot Asset Library](https://docs.godotengine.org/en/stable/community/asset_library/what_is_assetlib.html): catálogo gratuito de addons, scripts y herramientas bajo licencias variadas (MIT, GPL, Boost, entre otras). Más útil para herramientas de desarrollo que para conseguir edificios terminados.
- [OpenGameArt](https://opengameart.org/): tiene recursos con licencias mixtas; revisar cada ficha y obligaciones de atribución/compartición.
- [CGTrader](https://www.cgtrader.com/), [itch.io](https://itch.io/game-assets), [Unity Asset Store](https://assetstore.unity.com/) y otros mercados: investigar por categoría y licencia individual. No asumir que “gratis” significa redistribuible.

## 5. Reglas de licencias para nuestro futuro paquete

1. **CC0:** opción preferida cuando queramos modificar y redistribuir el archivo fuente en nuestra biblioteca, conservando evidencia de la licencia original.
2. **CC-BY:** puede usarse si podemos mantener atribución, autor y enlace visibles junto al asset y en los créditos del producto.
3. **Royalty-free / Standard License:** puede permitir incorporar el modelo en un juego o aplicación, pero normalmente prohíbe redistribuir el modelo fuente como asset independiente. No usarlo dentro de un paquete de modelos vendible sin permiso adicional.
4. **Editorial / No comercial / licencias ambiguas:** no incorporar a un producto comercial.
5. Registrar siempre licencia y versión por archivo, no solo por página o plataforma.

## 6. Primera recomendación de producción

- **Calles y blockout:** probar primero Modular Havana Street y Lowpoly.download.
- **Módulos de ciudad:** probar Low Poly City Kit (129 GLB CC0) y Quaternius Buildings Pack.
- **Texturas de desgaste y materiales:** Poly Haven y ambientCG.
- **Puntos reconocibles:** buscar cada edificio por nombre y ubicación; si existe modelo fiel y con licencia adecuada, adaptarlo. Si no, documentar la búsqueda y producir uno propio desde fotos.
- **Wajay:** no usar casas coloniales genéricas como sustituto de viviendas reales de Wajay. Se necesita un set de fotos y validación del usuario.

## 7. Próximas verificaciones antes de integrar un paquete

- Descargar y abrir una muestra de cada candidato.
- Verificar escala, orientación, malla, UV, materiales, textura, triángulos y peso real del archivo.
- Probar rendimiento y memoria en Android de gama baja.
- Revisar si hay piezas repetidas o modelos con licencias distintas dentro del mismo ZIP.
- Guardar copia local del archivo de licencia y su URL.
- Pedir aprobación del usuario antes de adoptar un recurso como base de un edificio emblemático.

## Fuentes principales verificadas

- [Poly Haven: licencia CC0](https://polyhaven.com/license)
- [ambientCG: licencia CC0](https://docs.ambientcg.com/license/)
- [Kenney: preguntas sobre licencia](https://kenney.nl/support)
- [Quaternius: Buildings Pack](https://quaternius.com/packs/buildings.html)
- [Sketchfab: Download API y atribución](https://sketchfab.com/developers/download-api/guidelines)
- [Fab: licencia estándar](https://www.fab.com/eula?lang=es-es)
- [BlendKit: licencias](https://www.blendkit.com/docs/licenses/)
- [Godot: Asset Library](https://docs.godotengine.org/en/stable/community/asset_library/what_is_assetlib.html)
- [Modular Havana Street](https://sketchfab.com/3d-models/modular-havana-street-low-poly-asset-kit-74f1e89642114d448168b2f0a1f1d56b)
- [Low Poly City Kit](https://github.com/kayquer/kit-cidade-lowpoly)
- [Lowpoly.download](https://lowpoly.download/)
