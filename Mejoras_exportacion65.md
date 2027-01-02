# Exportación geográfica · revisión 65.1

Exportar plano → Mapa → Geográfico incorpora Sin fondo, PNOA, OpenStreetMap calles, gris y densidad GHSL. Al abrir desde el editor geográfico se toma inicialmente el fondo seleccionado; las preferencias posteriores se conservan en el proyecto y en los encuadres nuevos. Los encuadres antiguos siguen siendo compatibles.

El área de mapa ocupa todo el ancho y la altura disponibles después del título, leyenda y atribución. Se amplía el campo visible alrededor del mismo centro para adaptarse a la proporción, sin estirar la red ni recortar el área solicitada. Zoom y recorte utilizan esa misma transformación. Las dimensiones originales de los encuadres guardados no se reescriben.

El fondo se incorpora como imagen de datos en el SVG y se conserva al generar PNG, PDF o ZIP de comparación. Incluye la atribución. La carga es asíncrona, se identifica por proveedor, encuadre y resolución, y nunca sustituye la vista con una respuesta antigua. Las descargas quedan bloqueadas hasta disponer del fondo; ante un error se ofrece reintentar o elegir Sin fondo. Fondo transparente desactiva el fondo cartográfico. PNOA y OSM utilizan la resolución limitada de los servicios del editor; la densidad conserva el recorte regional y el año 2020, sin inventar cobertura fuera de él.

La prueba nueva ejecuta la función real de exportación, comprueba el centro, proporciones, cobertura completa, ausencia de mutaciones, imagen incorporada, atribución, transformación de zoom/recorte, carga compartida y errores explícitos. El resto de pruebas mantiene las garantías de compatibilidad, propuestas, trazados manuales, tiempos y referencias congeladas.

## Opacidad del fondo · revisión 65.2

Exportar plano → Mapa → Geográfico muestra «Opacidad del fondo» de 0 a 100 %. Solo atenúa la imagen cartográfica; los trazados, estaciones, etiquetas y atribuciones conservan su intensidad. El ajuste se aplica a la vista previa y a SVG, PNG, PDF y comparación A/B. Cambiarlo reutiliza la imagen descargada.

Cada encuadre nuevo guarda su opacidad, junto al resto de su estilo, y la recupera al seleccionarlo o reabrir el proyecto. Los encuadres anteriores que no tienen este campo se abren al 100 %, como antes. El control se desactiva sin fondo o en esquema. Las pruebas ejercitan la exportación real a 0, 35 y 100 %, comprueban que la red no se atenúe y verifican la serialización y restauración del control.
