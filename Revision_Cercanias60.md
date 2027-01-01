# Contraste de las paradas de Cercanías con Renfe

Se han revisado los 13 servicios de Cercanías representados en el editor, incluido el CIVIS ya corregido: 95 estaciones, 32.832 registros de viaje y 100 patrones del GTFS público de Renfe. De ellos, 98 tienen al menos dos paradas y permiten comparar un recorrido. Las cifras de viajes corresponden a los registros de la descarga para sus distintas fechas: no son frecuencias diarias.

## Resultado y corrección

Los patrones de Red actual coinciden exactamente, en orden y en ambos sentidos, con patrones del GTFS. No se han alterado recorridos que ya coincidían, ni se ha prolongado una línea combinando todos sus servicios parciales.

Se corrige una discrepancia en la comparación: al partir de un escenario con la futura parada de Cercanías en Alonso Martínez, esta podía incluirse también en Actual. Ahora:

- Actual excluye esa parada en C3, C4a y C4b.
- Con propuestas la conserva, y cada actuación puede incluirse o excluirse de los cálculos por separado.
- La estación de Metro de Alonso Martínez permanece en la red existente.
- Los proyectos guardados mantienen sus propuestas, nombres, opciones y trazados manuales. La separación se calcula sobre modelos derivados: no reescribe los datos del proyecto ni mueve estaciones.
- Los controles de visibilidad siguen siendo independientes de la inclusión en cálculos.

## Patrones actuales contrastados

| Servicio del editor | Paradas | Viajes que coinciden en el sentido del modelo | En sentido inverso | Resultado |
|---|---:|---:|---:|---|
| C1 | 4 | 2116 | 2116 | Coincide en ambos sentidos |
| C2 | 19 | 1213 | 1108 | Coincide en ambos sentidos |
| C3 | 13 | 1612 | 1606 | Coincide en ambos sentidos |
| C4a | 15 | 1118 | 1175 | Coincide en ambos sentidos |
| C4b | 15 | 1155 | 1145 | Coincide en ambos sentidos |
| C5 | 23 | 1931 | 1895 | Coincide en ambos sentidos |
| C7 | 24 | 785 | 735 | Coincide en ambos sentidos |
| C8a | 12 | 537 | 576 | Coincide en ambos sentidos |
| C8b | 14 | 558 | 547 | Coincide en ambos sentidos |
| C8s | 4 | 99 | 79 | Coincide en ambos sentidos |
| C9 | 3 | 135 | 135 | Coincide en ambos sentidos |
| C10 | 18 | 968 | 984 | Coincide en ambos sentidos |
| CIVIS | 9 | 22 | 22 | Coincide en ambos sentidos |

Las denominaciones comerciales o los nombres generales de las rutas GTFS pueden abarcar variantes que no recorren todos los trenes. Se han contrastado las secuencias de stop_times, no se han deducido paradas solo del nombre de la línea.

## Variantes y límites de la fuente

- C1 tiene servicios cortos Chamartín–Aeropuerto T4 y otras variantes. El patrón corto del modelo está confirmado; no se sustituye por un recorrido más largo solo por el nombre general de la ruta.
- C7 incluye servicios hasta Alcalá y algunos hasta Guadalajara. El patrón del modelo hasta Alcalá está confirmado; no se atribuye la prolongación a todos sus servicios.
- C10 tiene servicios Villalba–Chamartín y otras cabeceras/servicios semidirectos. El patrón del modelo está confirmado. No se prolonga automáticamente hasta el aeropuerto por la denominación de la ruta.
- La etiqueta C4 del GTFS contiene siete patrones parciales del tronco común. Están cubiertos por los recorridos C4a/C4b del modelo, sin añadir una línea duplicada ni duplicar frecuencias.
- La lanzadera C8s entre Santa María de la Alameda y El Escorial figura bajo C8a en el GTFS. Se conserva C8s en el editor y se documenta esa correspondencia.
- C9 coincide en sus tres paradas, pero el recurso la identifica con route_type=3, autobús. Este contraste no certifica una reapertura ferroviaria ni transforma automáticamente el trazado del proyecto en un servicio por carretera.
- Hay 171 registros C8b con cero o una parada. Se excluyen del contraste de recorridos, sin interpretar esos datos incompletos como cierres o supresiones de estaciones.
- La simulación conserva sus parámetros de operación. El contraste de paradas no equivale a integrar todos los calendarios, frecuencias y variantes del GTFS ni a ofrecer información en tiempo real.

## Comprobaciones de los cálculos

- Batería completa de pruebas del editor, incluida compatibilidad de proyectos, propuestas, trazados, mapas e isócronas.
- 2.476 comparaciones en C3/C4a/C4b, en hora punta/valle y con/sin medianas: los viajes entre paradas existentes mantienen sus tiempos al incluir la parada propuesta.
- Auditoría de toda la red: 811.288 pares evaluados en 12 casos de horario, red, transbordos y ampliaciones; 602.321 itinerarios con las mismas condiciones de servicio; 0 ahorros artificiales detectados, tolerancia 1e-8 minutos.
- El motor de horarios, las coordenadas, las geometrías manuales y los datos iniciales de los proyectos se mantienen. La corrección afecta a la referencia de qué paradas son existentes y cuáles propuestas.

## Datos y reproducción

[Informe estructurado de paradas](auditoria-cercanias60.json) · [Auditoría de tiempos](auditoria-tiempos60.json).

Fuente: [Renfe Data · Horarios de Cercanías](https://data.renfe.com/dataset/horarios-cercanias/resource/6f1523c6-a9e3-48e3-9ace-bb107a762be6), [GTFS público](https://ssl.renfe.com/ftransit/Fichero_CER_FOMENTO/fomento_transit.zip). Renfe Operadora, CC BY 4.0. SHA-256 de la descarga: d1a32bfe5cdab93bfee442c8c32c91341056a20d285f2a8b337f4e112831fcd3.

La correspondencia de las 95 estaciones se revisa por código, nombre y coordenadas; las coordenadas de la descarga y las del modelo coinciden con redondeo inferior a un metro. Los informes documentan el patrón actual, los patrones alternativos y sus conteos, sin leer proyectos privados del navegador.

Reproducción: scripts/audit-cercanias60.mjs y scripts/build-cercanias-report60.mjs usan la descarga descomprimida en .pedestrian-cache/renfe59. Las pruebas específicas están en scripts/check-cercanias60.mjs; la auditoría extensa se ejecuta con node --run test:network-times. El código de referencia se sincroniza con scripts/sync-cercanias60.mjs.
