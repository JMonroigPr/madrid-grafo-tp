# Exportación geográfica · revisión 65.1

Exportar plano → Mapa → Geográfico incorpora Sin fondo, PNOA, OpenStreetMap calles, gris y densidad GHSL. Al abrir desde el editor geográfico se toma inicialmente el fondo seleccionado; las preferencias posteriores se conservan en el proyecto y en los encuadres nuevos. Los encuadres antiguos siguen siendo compatibles.

El área de mapa ocupa todo el ancho y la altura disponibles después del título, leyenda y atribución. Se amplía el campo visible alrededor del mismo centro para adaptarse a la proporción, sin estirar la red ni recortar el área solicitada. Zoom y recorte utilizan esa misma transformación. Las dimensiones originales de los encuadres guardados no se reescriben.

El fondo se incorpora como imagen de datos en el SVG y se conserva al generar PNG, PDF o ZIP de comparación. Incluye la atribución. La carga es asíncrona, se identifica por proveedor, encuadre y resolución, y nunca sustituye la vista con una respuesta antigua. Las descargas quedan bloqueadas hasta disponer del fondo; ante un error se ofrece reintentar o elegir Sin fondo. Fondo transparente desactiva el fondo cartográfico. PNOA y OSM utilizan la resolución limitada de los servicios del editor; la densidad conserva el recorte regional y el año 2020, sin inventar cobertura fuera de él.

La prueba nueva ejecuta la función real de exportación, comprueba el centro, proporciones, cobertura completa, ausencia de mutaciones, imagen incorporada, atribución, transformación de zoom/recorte, carga compartida y errores explícitos. El resto de pruebas mantiene las garantías de compatibilidad, propuestas, trazados manuales, tiempos y referencias congeladas.
