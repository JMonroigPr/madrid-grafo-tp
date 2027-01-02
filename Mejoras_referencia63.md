# Revisión 63.1 · referencia base congelada y versionada

## Uso

1. Abre **Tiempos y accesibilidad → Referencia y método** en el escenario que quieras estudiar.
2. Espera a que se preparen las conexiones peatonales, escribe un nombre y pulsa **Fijar nueva versión**.
3. La comparación pasa a usar esa versión como base. Continúa editando el escenario y sus propuestas de la forma habitual.
4. El selector permite recuperar v1, v2 y las demás versiones, o volver a **Base derivada · sin congelar**. Ninguna selección borra versiones ni cambia la red editable.

Cada captura toma la **base del escenario sin propuestas**, aunque se esté comparando con una versión anterior. Así, fijar v2 incorpora los cambios actuales de la red de partida y conserva v1. Si se desea otra red base, primero se prepara en el escenario correspondiente; el editor no sustituye los proyectos por un catálogo oficial.

## Datos que conserva cada versión

- Líneas, paradas, nombres, nodos y topología de la base capturada.
- Coordenadas efectivas, incluidas las compartidas por el proyecto. Una coordenada ausente permanece ausente y no se obtiene silenciosamente de un catálogo posterior.
- Geometría representada de cada tramo y servicio, además de los trazados manuales originales contenidos en la copia. Las geometrías manuales del escenario editable conservan su prioridad y permanecen intactas.
- Parámetros efectivos de operación de todas las líneas: velocidades, intervalos punta/valle, plazas y horas de servicio. Cambiar estos parámetros después solo afecta al escenario editable.
- Enlaces peatonales, tiempos de conexión resueltos, accesos asociados y versión de los datos de calles.
- Nombre, número de versión, fecha de captura y revisión de aplicación.

Origen, hora de salida, filtro de red, punta/valle y margen de transbordo siguen siendo condiciones de consulta comunes y modificables. Las estimaciones se calculan con el motor de la revisión cargada; congelar datos no convierte sus tiempos en horarios oficiales ni archiva un ejecutable del motor.

## Mapas y peatones

La referencia y la propuesta usan sus propios modelos, coordenadas, accesos y conexiones. Mover una estación o cambiar un acceso de la propuesta no mueve la base ni sus áreas. Las estaciones que solo existen en la referencia siguen pudiendo consultarse y sus accesos son de solo lectura.

Los tiempos de conexión a pie capturados permanecen guardados. Las áreas utilizan las calles de la versión registrada. Si una actualización proporciona otra versión de ese recurso externo, se avisa y se dejan de dibujar las áreas de la referencia: no se reasignan sus accesos automáticamente a otras calles. Para reproducir esas áreas hay que conservar los recursos peatonales de la versión indicada. No se incluyen 11,79 MB de calles dentro de cada proyecto.

## Conservación, versiones y exportación

La información se añade a `model.references63`, sin cambiar el formato de proyecto `madrid-v4.4`. Los proyectos anteriores siguen usando su base derivada hasta que el usuario fija una referencia. No hay migración automática ni sobrescritura de proyectos, propuestas o trazados.

Cada versión contiene una copia independiente y sin referencias anidadas. Crear otra versión nunca reemplaza una anterior. El selector activo y las versiones se conservan al guardar, duplicar escenarios, exportar/importar JSON y guardar una copia del análisis. La captura y selección participan en Deshacer/Rehacer. El límite es de 32 versiones por escenario; no se elimina ninguna automáticamente.

El CSV y la copia del análisis identifican la versión utilizada, su fecha y procedencia peatonal. Las referencias importadas se validan antes de sustituir el proyecto abierto.

## Comprobaciones

- **236.672 pares origen–destino**, en punta y valle, conservan sus tiempos al fijar la red incluida.
- Colombia–Santiago Bernabéu mantiene **15,289984 minutos** al capturar y al recuperar v1 después de modificar la red editable.
- Pruebas de cambios posteriores de paradas, coordenadas, nombres, operación, trazados y conexiones; v1 permanece idéntica.
- v2 conserva v1; seleccionar una versión anterior o volver a base derivada no elimina versiones.
- Importación real del proyecto y copia de análisis: propuestas, visibilidad, geometrías manuales y referencia activa conservadas.
- Dos orillas sin puente: referencia y propuesta generan áreas y conexiones desde sus propios accesos, sin cruzar la barrera. Un cambio de versión de calles no remapea silenciosamente la referencia.
- Referencias inválidas o anidadas se rechazan conservando el proyecto abierto. Se mantiene la batería anterior de cálculos, horarios, geometría, accesibilidad y rendimiento.
