# CIVIS: paradas verificadas y compatibilidad de proyectos

El GTFS público de Renfe contiene dos relaciones C2c (10T0105C2c y 10T0106C2c). En la descarga contrastada hay 44 viajes, 22 por sentido, y un único patrón de nueve paradas en cada dirección:

1. Chamartín–Clara Campoamor.
2. Fuente de la Mora.
3. San Fernando de Henares.
4. Torrejón de Ardoz.
5. Alcalá de Henares.
6. Alcalá de Henares–Universidad.
7. Meco.
8. Azuqueca.
9. Guadalajara.

El sentido inverso utiliza las mismas paradas en orden inverso. Soto del Henares y La Garena se conservan como puntos de paso, sin parada del CIVIS. Otras líneas siguen prestando servicio en ambas estaciones.

## Cambios en el editor

- San Fernando se añade al CIVIS de Red actual y Propuesta completa, usando la estación ya existente y sus accesos peatonales.
- Los dos nuevos segmentos Fuente de la Mora–San Fernando y San Fernando–Torrejón utilizan geometría OSM del contorno. Se conserva también la referencia larga anterior para proyectos y trazados antiguos.
- Las restantes líneas y propuestas conservan recorridos, paradas, nombres y opciones. Los controles de visibilidad y de inclusión en cálculos siguen siendo independientes.
- Los proyectos guardados o importados que mantienen exactamente el recorrido y las paradas del CIVIS original reciben la corrección. La actualización crea una copia del modelo: no modifica los datos de importación y conserva un registro de la secuencia y del tramo anteriores en civisRevision59.
- Los trazados geográficos manuales permanecen almacenados sin cambios. Si el tramo largo tenía una geometría manual, los dos nuevos tramos la reutilizan conservando sus vértices, con el enlace al punto de San Fernando. Los trazados manuales específicos de cada tramo mantienen prioridad.
- Los CIVIS con un recorrido, una lista de paradas, una ampliación o el trazado esquemático del tramo largo personalizados no se sobrescriben. Sus demás datos también permanecen intactos.
- Los parámetros de operación y los horarios importados del proyecto se conservan. Se corrige el patrón de paradas del modelo; no se sustituye la simulación por un calendario de circulación real ni se cambian automáticamente sus frecuencias.

## Comprobaciones

- Las nueve paradas coinciden con todos los viajes C2c del GTFS descargado, en ambos sentidos.
- 324 cálculos sobre el CIVIS aislado, desde sus nueve paradas, en hora punta/valle y con/sin medianas: accesibilidad en ambas direcciones, cero transbordos y ausencia de ahorros cuando no cambia la red.
- 8.673 itinerarios coincidentes en toda la red, desde las nueve paradas del CIVIS, con las mismas condiciones en Red actual y Con propuestas: ninguna diferencia de tiempo artificial (tolerancia 1e-8 minutos).
- Pruebas de importación antigua, aplicación repetida, copia de seguridad, parámetros personalizados, otras propuestas, coordenadas y geometría manual.
- El motor de tiempos no se modifica. Los trayectos pueden cambiar legítimamente por la nueva parada y por la supresión de las dos paradas incorrectas. Las isócronas usan ese mismo modelo corregido en los dos escenarios.

La descarga incluye servicios programados para fechas concretas; la existencia de un patrón no garantiza que circule un tren en una fecha u hora determinada. El editor mantiene sus supuestos de simulación. Para viajar debe consultarse el horario del operador.

## Fuentes y reproducción

[Renfe Data: horarios de Cercanías](https://data.renfe.com/dataset/horarios-cercanias/resource/6f1523c6-a9e3-48e3-9ace-bb107a762be6) · [GTFS público de Renfe](https://ssl.renfe.com/ftransit/Fichero_CER_FOMENTO/fomento_transit.zip). Datos: Renfe Operadora, CC BY 4.0. SHA-256 de la descarga y secuencias originales en [auditoria-civis59.json](auditoria-civis59.json).

La auditoría geométrica de la fase 58 es una instantánea anterior a esta corrección de paradas. Sus datos siguen disponibles como registro del contraste cartográfico.

Para reproducir el contraste se descomprime el GTFS en .pedestrian-cache/renfe59 y se ejecuta scripts/audit-civis59.mjs. Las pruebas están en scripts/check-civis59.mjs. Las referencias cartográficas se regeneran con scripts/build-rail-reference58.mjs usando la extracción OSM conservada en caché; el código de compatibilidad se sincroniza con scripts/sync-civis59.mjs.
