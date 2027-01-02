# Carreteras y símbolos en Exportar plano · 66.1

En Geográfico, «Autovías y autopistas» incorpora la capa vectorial M-30, M-40, M-50, M-607, A-1 a A-6, A-42 y R-5. Tiene su propio control de opacidad de 0 a 100 %, independiente del mapa de fondo. Se dibuja debajo de la red, incluye atribución y rótulos viarios cuando hay espacio sin solapar las etiquetas y estaciones. Se puede usar sin mapa de fondo. Son los mismos datos OSM simplificados de la capa del editor, sin nuevas verificaciones cartográficas.

La selección de esta capa en la exportación es independiente del editor. Al abrir inicialmente desde el modo geográfico puede adoptar la selección del editor; después se conserva su propia preferencia. Los encuadres nuevos guardan activación y opacidad. Los anteriores se abren con la capa desactivada y opacidad de referencia del 60 %, evitando que hereden el estado de otro encuadre.

«Tamaño de las estaciones» queda visible en Estilo, fuera de Intensidad y grosor. Su rango es 25–200 %. El 100 % conserva el aspecto anterior; ahora también se reducen los círculos de los intercambiadores que antes tenían un mínimo ligado al ancho del conjunto de líneas. El contorno de los símbolos se adapta al tamaño. No cambia el grosor de los trazados, sus datos ni los cálculos. Cada encuadre conserva su valor previo de node42; si no lo tenía, utiliza 100 %.

Los ajustes se aplican a vista previa, comparación A/B, SVG, PNG, PDF y ZIP. La descarga espera a que la capa viaria esté disponible. Si falla, muestra reintentar o desactivar la capa, sin descargar silenciosamente un plano parcial. La carga se reutiliza al ajustar opacidad, tamaño o encuadre.

La prueba de exportación ejecuta el generador real y comprueba independencia de opacidades, atribución, geometrías viarias intactas, radios de intercambiadores a 25/100/200 %, restauración de los tres controles, carga compartida y errores explícitos. Las demás comprobaciones verifican proyectos, propuestas, trazados manuales, tiempos y referencias congeladas.
