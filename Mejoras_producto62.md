# Revisión 62.1 · alternativas y reproducción del análisis

## Funciones añadidas

**Menos transbordos.** Al seleccionar un destino, cada itinerario muestra una alternativa plegada si evita al menos un transbordo y añade como máximo 60 minutos. Entre las opciones admisibles se priorizan menos transbordos y después menor tiempo. Se reutilizan las mismas conexiones de servicio, fases, intervalos, márgenes y enlaces peatonales que calcula la simulación. El viaje más rápido sigue alimentando la tabla, los ahorros y las isócronas. La alternativa se calcula bajo demanda y se reutiliza por resultado y destino.

**Sensibilidad a la salida.** En el itinerario, «¿Qué cambia si salgo antes o después?» compara la hora seleccionada con 15 minutos antes y después, usando el mismo motor y propuestas. Muestra tiempos, ahorro y transbordos. No extrapola estabilidad a todo el día ni representa puntualidad real.

**Copia del análisis.** «Guardar copia del análisis» descarga un JSON compatible con Importar. Incluye todos los escenarios del proyecto, propuestas e inclusión/visibilidad, geometrías manuales, configuración, resultados e itinerarios, alternativa del destino seleccionado, sensibilidad consultada, operación efectiva de cada servicio calculado, revisión y procedencia/versiones de datos. El archivo permanece local y no se envía al servidor. El paquete conserva el archivo de resultados en `planning.analysisArchive62`; no acumula archivos anteriores al generar uno nuevo.

Al importar la copia se recupera el proyecto y la configuración del análisis. «Referencia y método» identifica la revisión archivada y explica que la vista vuelve a calcularse con la aplicación actual. Los resultados originales permanecen en el JSON y en los siguientes guardados del proyecto. La reproducción exacta exige conservar también la revisión de aplicación y los datos externos indicados; no se incluyen el grafo peatonal completo ni las imágenes de fondo.

**Ayudas por tarea.** La ayuda incorpora tres recorridos breves: explorar, editar un trazado y comparar una propuesta. Se conserva la guía anterior y sus atajos. Las nuevas opciones analíticas permanecen plegadas dentro del itinerario.

## Comprobaciones y mantenimiento

- El cálculo más rápido mantiene exactamente su código temporal. Únicamente expone su grafo derivado a la nueva consulta de alternativas; este grafo no se guarda en el proyecto ni en el JSON de análisis.
- El nuevo solucionador se contrasta con enumeración exhaustiva independiente en 160 redes pequeñas con intervalos, esperas, enlaces a pie y continuaciones de línea. Las alternativas reales se comprueban además contra las conexiones y horarios del motor.
- Se prueban la sensibilidad de Colombia–Santiago Bernabéu y la importación real de una copia con propuestas, decisiones de cálculo, visibilidad y geometrías manuales.
- El código de estas funciones tiene un módulo fuente separado y un sincronizador; la prueba exige su coincidencia con el HTML autónomo.
- La compilación de Vercel ejecuta ahora toda la batería de pruebas antes de preparar el sitio, y comprueba la revisión declarada. Un fallo impide preparar el nuevo despliegue.

## Alcance conservado y pendientes

No se sustituyen modelos guardados, geometrías, propuestas ni datos externos de la red. La base sigue siendo la red derivada del escenario sin propuestas, identificada explícitamente en la revisión anterior. No se convierte en una referencia oficial inmutable.

Continúan pendientes la referencia congelada/versionada elegible, el contraste geométrico de corredores restantes, mediciones en dispositivos físicos, más separación de módulos, ponderación territorial y origen por punto de calle. Se mantienen los límites de cobertura y accesibilidad peatonal ya documentados.
