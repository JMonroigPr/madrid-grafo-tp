# Fases implementadas

## P0: confianza e interpretación

- Alcance visual explicado junto a las propuestas y en ambos módulos de cálculo. La exclusión de actuaciones del modelo de cálculo no está implementada; requiere un escenario diferente.
- Guardado local explícito y accesible por teclado; acceso directo a la biblioteca y creación de versiones.
- Escenarios A/B y redes compartidos entre Analizar y Planificar, persistidos dentro de planning.context45, con valores predeterminados compatibles con proyectos anteriores.
- Patrones distintos para geometría aproximada y propuesta en el mapa geográfico y la publicación; leyenda y fuentes.
- Se mantienen las correcciones de cámara y sincronización del fondo.

## Paneles e inspector

- Pestañas Red, Propuestas y Capas; el fondo y su opacidad pasan a Capas.
- Inspector de línea: Resumen, Paradas y Geometría. Acceso explícito desde el esquema al editor geográfico.
- Búsqueda de tramos por estación; navegación por teclado de las pestañas.
- Se mantienen los controles originales y sus eventos; no se cambian claves de almacenamiento ni formato de proyecto.

## Verificación

Ejecutados check-geographic.mjs, check-basemap.mjs, check-workspace.mjs y build.mjs.

Revisión en una dirección de despliegue aislada: inspector, búsqueda, apertura y cancelación de geometría, fondo PNOA sin cambio de viewBox, estabilidad durante la sesión, transferencia del filtro Metro de Analizar a Planificar y creación de una versión recuperable. Sin errores de consola observados. No se modificaron proyectos del dominio principal.

Quedan para fases posteriores los objetos persistentes de actuación, exclusión del cálculo, recorridos guiados, paneles redimensionables y ampliaciones del análisis y la publicación.
