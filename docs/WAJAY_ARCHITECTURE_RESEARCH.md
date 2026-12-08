# Investigación arquitectónica: Wajay (Boyeros), La Habana

**Fecha de consulta:** 8 de diciembre de 2026  
**Estado:** investigación documental inicial; todavía no es un levantamiento fotográfico completo del barrio.  
**Objetivo:** definir familias arquitectónicas reales para modelar Wajay sin convertir una casa cubana genérica en una falsa réplica local.

## 1. Hallazgo principal: Wajay tiene un patrimonio residencial moderno documentado

El estudio académico de Ruslan Muñoz Hernández y Gabriela González González, publicado en *Revista INVI* (vol. 30, n.º 84, agosto de 2015), documenta la labor del Instituto Nacional de Ahorro y Vivienda (INAV) en La Habana entre 1959 y 1962.

El estudio identifica dos conjuntos vinculados directamente con Wajay, entonces dentro del territorio que hoy corresponde a Boyeros:

- **Reparto Roberto Negrín, Ampliación del Wajay:** 6 modelos de vivienda y 320 viviendas construidas.
- **Residencial INAV, Nuevo Wajay:** 14 modelos y 34 viviendas construidas.

El artículo también explica que las casas individuales de los repartos suburbanos del INAV seguían un patrón de vivienda aislada, rodeada de jardín y con portal. A escala nacional, los modelos individuales variaban entre 55 y 153 m², con dos a cinco habitaciones y uno o dos baños. En La Habana se combinaron distintos modelos dentro de un mismo frente de calle para evitar una imagen repetitiva.

**Importante:** esos datos son del programa INAV y de los dos conjuntos de Wajay citados. No demuestran que todas las viviendas actuales del barrio tengan ese estilo. Wajay debe representarse como un tejido de distintas épocas, reformas y tipologías.

## 2. Rasgos arquitectónicos documentados en las viviendas INAV

El artículo señala variaciones de los modelos por:

- Volumen y disposición de los espacios.
- Inclinación y forma de las cubiertas.
- Ubicación, proporción y distribución de puertas y ventanas.
- Incorporación de carport o cochera en el frente o en los laterales.
- Revestimientos de ladrillo, piezas cerámicas y bloques a la vista.
- Lucetas de colores y celosías para filtrar la luz solar.
- Jardín y portal como elementos de relación entre la casa y la calle.

La investigación describe además viviendas ventiladas y espaciosas, con privacidad entre las áreas íntimas y sociales.

### Consecuencias para nuestros modelos

No crear una única “casa cubana” que se repita por todo Wajay. La primera familia debe ser modular y permitir variaciones reales:

1. Volumen principal de una planta.
2. Portal delantero, con diferentes profundidades y soportes.
3. Cubierta plana o inclinada según la referencia concreta.
4. Cochera frontal o lateral opcional.
5. Ventanas de diferentes proporciones y posiciones.
6. Paños de ladrillo, cerámica o bloque visto como variantes, no como decoración obligatoria.
7. Celosías o lucetas únicamente donde las fotografías las confirmen.
8. Jardín, cerca, portal y acceso peatonal como piezas separadas.

## 3. Lo que aún no está demostrado

La publicación ofrece datos de cantidad de modelos y viviendas, además de una descripción de los rasgos de los repartos del INAV. Sin embargo, la información consultada no permite identificar con seguridad la fachada exacta de cada uno de los seis modelos de Roberto Negrín ni de los catorce de Residencial INAV.

La figura ilustrada en el artículo muestra viviendas de Capri y una planta de uno de los modelos ejecutados en La Habana; no debe etiquetarse como una casa de Wajay.

Por tanto, no vamos a copiar esa imagen y afirmar que es una vivienda específica de Wajay. Para una réplica local hacen falta fotografías de las calles y casas concretas, o planos/fotos históricas inequívocamente identificados.

## 4. Primera clasificación de la biblioteca Wajay

La biblioteca debe separar las tipologías por evidencia y no mezclarlas en un único estilo:

| Familia | Estado de investigación | Uso |
|---|---|---|
| Vivienda INAV / Roberto Negrín | Documentada en cantidad y rasgos generales; faltan fachadas de cada modelo | Primera familia prioritaria para estudiar |
| Vivienda Residencial INAV / Nuevo Wajay | Documentada: 14 modelos y 34 viviendas; faltan fichas visuales individuales | Segunda familia prioritaria |
| Vivienda cubana tradicional de una planta | Rasgos generales conocidos, pero falta comprobar su presencia y variantes exactas en las calles elegidas | Añadir tras documentación local |
| Vivienda autoconstruida o ampliada | Debe registrarse como evolución real de cada inmueble, no como un estilo único | Variantes de fachadas, cierres y ampliaciones |
| Comercio y servicios de barrio | Pendiente de levantamiento local | Modelar después de viviendas |
| Edificios comunitarios y espacios públicos | Pendiente de inventario y referencias | Fases posteriores |

## 5. Flujo de producción de cada edificio

1. Identificar calle, zona o conjunto de Wajay.
2. Buscar primero modelos existentes y revisar licencia, formato, peso y posibilidad legal de adaptación/redistribución.
3. Reunir fotografías de frente, laterales, parte trasera y contexto de calle cuando sea posible.
4. Crear ficha con rasgos observados y rasgos aún desconocidos.
5. Elegir reutilizar, adaptar o modelar desde cero.
6. Preparar GLB optimizado para móvil, con materiales y texturas ligeros.
7. Incorporar a Cuba 3D como **Pendiente de revisión**.
8. El usuario inspecciona el modelo, señala diferencias y se prepara una nueva versión.
9. Solo el usuario puede dar la aprobación visual final para la referencia local.

No se debe marcar como réplica fiel un modelo basado únicamente en una tipología histórica general.

## 6. Preparación técnica para el futuro mapa jugable y el personaje

El personaje jugable no se construye en esta etapa, pero la biblioteca de edificios debe ser compatible con una escena 3D recorrible.

Requisitos que conviene mantener desde ahora:

- Escala coherente en metros; usar una altura humana de referencia cercana a 1,7–1,8 m para validar puertas, ventanas, portales y aceras.
- Origen/pivote de los edificios en la base del terreno, con orientación consistente.
- Colisiones simples separadas de la geometría visual para que el personaje no atraviese paredes, muros ni mobiliario.
- Entradas, aceras, portales, escaleras y pasos con dimensiones transitables.
- No colocar detalles importantes únicamente en texturas si luego deben tener colisión o interacción.
- Mantener modelos modulares y con LOD o variantes simplificadas para cargar el barrio por sectores.
- Evitar texturas enormes y geometría innecesaria para el teléfono objetivo.

### Especificación futura del personaje

Cuando llegue esa fase, crear o adaptar un personaje humanoide 3D con:

- Malla optimizada y materiales ligeros.
- Esqueleto humanoide compatible con glTF 2.0.
- Animaciones separadas: idle, caminar, correr, giro, salto y caída/aterrizaje.
- Punto de apoyo en los pies y altura coherente con puertas y mobiliario.
- Colisión/cápsula independiente de la malla visual.
- Controles táctiles móviles: joystick virtual y botones contextuales.
- Cámara en tercera persona como primera opción; evaluar primera persona más adelante.
- Posibilidad de cambiar ropa/apariencia sin rehacer el esqueleto.

El motor del juego todavía no está fijado en esta ficha; la exportación glTF/GLB y la separación entre malla, rig, animaciones y colisiones mantendrán abiertas las opciones.

## 7. Fuentes consultadas

- Muñoz Hernández, Ruslan; González González, Gabriela. “Labor desarrollada por el Instituto Nacional de Ahorro y Vivienda (INAV) en La Habana (1959-1962)”. *Revista INVI*, vol. 30, n.º 84, agosto de 2015.  
  https://www.scielo.cl/scielo.php?pid=S0718-83582015000200004&script=sci_arttext  
  DOI: https://doi.org/10.4067/S0718-83582015000200004
- Archivo histórico de prensa: aviso de subasta para seis viviendas aisladas en el Reparto Residencial del INAV (Nuevo Wajay), febrero de 1960. Es evidencia de que existieron proyectos y documentación técnica de ese conjunto; no contiene por sí solo las fachadas completas.  
  https://ufdcimages.uflib.ufl.edu/AA/00/06/51/94/00037/AA00065194_00037.pdf#page=12
- Guía de arquitectura de La Habana, Junta de Andalucía / Oficina del Historiador. Referencia general para arquitectura y urbanismo habaneros, no sustituto del levantamiento específico de Wajay.  
  https://www.juntadeandalucia.es/fomentoyvivienda/portal-web/web/ArquitecturaObras/ff9f9797-c990-11e4-8e2c-cd15664339ce

## 8. Próximo paso

La siguiente producción debe comenzar por una vivienda real de Wajay elegida como referencia, no por una casa inventada. La investigación documental ya permite orientar la búsqueda hacia Roberto Negrín y Residencial INAV; falta identificar visualmente el primer inmueble/modelo concreto antes de declararlo fiel.
