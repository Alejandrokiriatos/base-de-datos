# Requisitos futuros del personaje jugable

Este documento registra una necesidad futura del proyecto Cuba 3D / mapa jugable de Wajay. No significa que el personaje esté implementado.

## Objetivo
Un avatar humanoide controlable que pueda recorrer las calles y espacios del mapa, interactuar con el entorno y mantener una escala creíble junto a las viviendas.

## Requisitos de contenido
- Modelo 3D humanoide original o reutilizable con licencia compatible con el proyecto.
- Esqueleto/rig humanoide y animaciones separadas.
- Animaciones iniciales: idle, caminar, correr, giro, salto y aterrizaje.
- Materiales y texturas ligeros, con posibilidad de variantes de ropa.
- Modelo visual separado de la cápsula de colisión y del controlador de movimiento.
- Pivote en los pies y altura humana de referencia aproximada de 1,7–1,8 m.
- Exportación GLB/glTF 2.0 para conservar interoperabilidad.

## Requisitos de control y cámara
- Joystick virtual en pantalla.
- Botones táctiles para saltar y correr; acciones contextuales cuando el juego las necesite.
- Cámara en tercera persona inicialmente.
- Movimiento relativo a la cámara y giro suave.
- Colisión con edificios, muros, vehículos y mobiliario.

## Compatibilidad con la biblioteca arquitectónica
Desde ahora, los edificios deben:
- Usar escala y orientación consistentes.
- Tener colisiones simplificadas o datos suficientes para generarlas.
- Mantener despejados los accesos y zonas transitables.
- Permitir carga por sectores para no saturar el teléfono.
- Evitar depender de detalles visuales que no existan en la geometría cuando deban bloquear el movimiento.

## Puerta de investigación obligatoria
Antes de crear el avatar, buscar modelos y rigs existentes, revisar licencias y comprobar que permiten modificación y uso previsto. No elegir ni integrar un personaje por su apariencia sin revisar también el rig, animaciones, peso y licencia.
