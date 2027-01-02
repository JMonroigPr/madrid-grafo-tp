# Calidad de geometría y rendimiento · 64.2

En el inspector de una línea, abre Geometría. Puedes buscar por estación y filtrar los tramos aproximados, sin ubicar, personalizados, CRTM u OSM. La lista muestra doce tramos por página y conserva el índice original al editar. La búsqueda rápida permite «Revisar trazados aproximados y sus fuentes». Los filtros no modifican el proyecto, la visibilidad ni los cálculos. Las referencias OSM corresponden al contraste histórico de 2026-12-31; esta fase no añade verificaciones cartográficas.

En Tiempos y accesibilidad, «Rendimiento del cálculo» muestra tiempos del último trabajo completado: viajes, carga, descompresión, preparación del grafo, accesos, recorridos peatonales, dibujo y redibujado. Permite descargar un diagnóstico local sin geometrías ni estaciones. La copia del análisis conserva también estas métricas. Son medidas de la sesión, no un compromiso de velocidad o fluidez.

El detalle de accesos distingue los del proyecto, provisionales, CRTM y OSM, para cada red preparada. La procedencia no garantiza apertura ni accesibilidad sin escalones. Los accesos manuales mantienen su prioridad.

Cuando los modelos, paradas y tiempos son exactamente iguales, ambas vistas comparten el cálculo peatonal y la imagen. La preparación solo se comparte con modelos y conexiones idénticos. Cualquier diferencia conserva el procesamiento independiente. Las referencias congeladas mantienen su contenido y sus controles de versión.

## Validación

La compilación ejecuta las 19 comprobaciones del proyecto, incluida la regresión de referencias congeladas, tiempos de viaje y compatibilidad de importación. La nueva prueba comprueba búsqueda sin acentos, paginación, índices originales, ausencia de mutaciones, procedencia manual, rechazo de reutilización ante diferencias, igualdad de resultados y barreras desconectadas. Las pruebas existentes comprueban cancelación y entrega conjunta de las dos vistas.

## Pendiente

Continúan pendientes la ponderación poblacional y el origen desde una dirección o punto de calle. Esta fase facilita revisar geometrías; no corrige automáticamente trazados personalizados ni afirma que toda geometría de referencia sea exacta. No modifica datos guardados ni migra proyectos.
