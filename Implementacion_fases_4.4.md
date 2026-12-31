# Fases implementadas

## Cobertura completa del modelo (52)

- 344/344 estaciones existentes con acceso conectado al grafo público; 2 accesos de estudio separados para estaciones futuras, etiquetados y desactivables. Informe de cobertura y procedencia por estación.
- Accesos oficiales de Metro, Cercanías y Metro Ligero del CRTM; entradas y andenes OSM completos. Calles añadidas en las zonas pendientes, incluida La Fortuna.
- Conexiones locales comprobadas contra barreras y salidas por pasos ferroviarios cartografiados. Los recintos de entradas de Metro se distinguen de edificios ajenos; no se confunden niveles de estación del CRTM con capas OSM.
- Los accesos manuales y sus exclusiones tienen prioridad. Los proyectos importados con IDs distintos pueden reconocer la misma estación por nombre y ubicación, también con coordenadas oficiales. Sin cambios en modelos, recorridos, propuestas ni geometría guardada.
- check-coverage52 verifica totalidad, grafo comprimido, referencias, barreras, pasos, hipótesis separadas y conservación de decisiones manuales.

## Red peatonal real

- Copia local de calles, caminos, accesos y relaciones de estaciones de OpenStreetMap, con atribución y licencia ODbL. Consulta reanudable fuera de la aplicación; no hay peticiones a Overpass durante el uso.
- Grafo por identificadores OSM: respeta conexiones reales, puentes/túneles, sentidos peatonales, permisos y puertas bloqueadas. Sin ajuste a la calle más cercana ni rellenos por envolventes.
- Accesos asociados por nombre, relación de estación y ubicación; las estaciones sin asociación confirmada se señalan y no generan área. Accesos de escenario editables en nodos de calles, persistidos y reversibles.
- Cálculo y renderizado de corredores en un Web Worker, con cancelación de resultados antiguos y caché por acceso; zoom y red siguen en la interfaz.
- Pruebas de río sin paso, puente, cruce a distinto nivel, sentido peatonal, permisos, estaciones movidas, cobertura incompleta, enlaces a pie y fragmentos de calle parcialmente alcanzables.

## Áreas isócronas (versión inicial, sustituida por red peatonal)

- Superficies acumuladas de 15/30/45/60 minutos sobre los mapas geográficos Actual y Con propuestas, con escala y cámara comunes. Se dibujan antes de las líneas y estaciones y no capturan los clics.
- Unión visual de círculos locales: tiempo de transporte más paseo final restante a 4,5 km/h, máximo 15 minutos. Sin envolventes que rellenen espacios inaccesibles entre estaciones distantes.
- Control Áreas de color persistido y compatible con proyectos antiguos; Ahorro conserva su representación por estación. Tabla, itinerarios, CSV y herramientas avanzadas conservados.
- Pruebas de umbrales, anidación, estaciones excluidas/inaccesibles, nuevas conexiones, radio restante, límite y ausencia de puentes artificiales.

## Tiempos y accesibilidad

- Vista principal con origen buscable o elegido en el mapa, escenario de trabajo, hora y condiciones comunes. La referencia Actual se deriva del mismo modelo sin propuestas, sin modificarlo.
- Mapas Actual, Con propuestas, Ahorro y Comparar; bandas por estación de 15/30/45/60 minutos, color por minutos o porcentaje de ahorro y navegación sincronizada.
- Tabla buscable y ordenable de tiempos, ahorro absoluto/relativo y transbordos del viaje más rápido. Selección de destino para consultar ambos itinerarios.
- Inclusión de propuestas individual/global con historial; conservación de la visibilidad del editor. Exportación CSV con configuración y propuestas; preferencias guardadas en el proyecto.
- Las funciones anteriores se conservan bajo Análisis avanzado. El motor de simulación se comparte mediante un adaptador compatible con sus herramientas anteriores.
- check-accessibility.mjs verifica base común, no mutación, bandas, fórmulas, nuevas conexiones, destinos inaccesibles, origen, viajes rápidos con más transbordos, propuestas desactivadas, CSV y compatibilidad del motor.
- Revisión en despliegue aislado: mapas y 346 destinos, búsqueda de origen, origen elegido en mapa, ahorro en minutos/porcentaje, itinerarios con transbordos, inclusión global/parcial, mapa del editor intacto, recuperación tras recargar y acceso a todas las secciones avanzadas. La tabla y los metadatos de CSV se validan también con pruebas del motor.

## P0: confianza e interpretación

- Controles independientes de visibilidad e inclusión en cálculo para cada actuación: ampliaciones de cada extremo, estaciones intermedias y líneas nuevas. Las exclusiones producen un modelo derivado para Analizar y Planificar, sin modificar la geometría ni los recorridos guardados. Se reconstruye el tramo base al excluir una estación intermedia.
- Guardado local explícito y accesible por teclado; acceso directo a la biblioteca y creación de versiones.
- Escenarios A/B y redes compartidos entre Analizar y Planificar, persistidos dentro de planning.context45, con valores predeterminados compatibles con proyectos anteriores.
- Patrones distintos para geometría aproximada y propuesta en el mapa geográfico y la publicación; leyenda y fuentes.
- Se mantienen las correcciones de cámara y sincronización del fondo.

## Paneles e inspector

- Pestañas Red, Propuestas y Capas; el fondo y su opacidad pasan a Capas.
- Inspector de línea: Resumen, Paradas y Geometría. Acceso explícito desde el esquema al editor geográfico.
- Búsqueda de tramos por estación; navegación por teclado de las pestañas.
- Se mantienen los controles originales y sus eventos; no se cambian claves de almacenamiento ni formato de proyecto.

## Interfaz compacta

- Menú Proyecto para biblioteca, archivos, versiones, GeoJSON, ayuda y restauración. Búsqueda, deshacer/rehacer, Planificar, Analizar y Publicar siguen visibles.
- Crear o ampliar agrupa las altas y conexiones. Red y Capas usan secciones plegables con nombres explícitos. Las familias de servicios se despliegan al elegir su filtro.
- Inspector contextual: aparece con una selección, se puede cerrar y volver a abrir desde Propiedades. Las acciones secundarias se pliegan; en edición de geometría destacan guardar/cancelar. El modo Etiquetas abre los campos de rotulación.
- Los controles individuales de propuestas siguen visibles. Las acciones globales se agrupan en Controles conjuntos y los nombres en Nombre y edición.
- Los desplegables recuerdan su estado durante la sesión. Son elementos nativos details/summary, accesibles por teclado; Escape cierra los menús flotantes. La búsqueda de acciones da acceso a los grupos nuevos.
- Se mueven los controles existentes, conservando sus identificadores y manejadores. No se altera el modelo de proyecto, la inclusión en cálculos ni las opciones de edición y publicación.

## Verificación

Ejecutados check-geographic.mjs, check-basemap.mjs, check-workspace.mjs, check-calculations.mjs y build.mjs. Las pruebas de cálculo ejecutan las funciones reales de Analizar y Planificar con la red incluida en el editor, comprobando independencia de visibilidad, continuidad de la red, oferta, viajes, geometría base, servicios compartidos, JSON, validación e historial.

Revisión en una dirección de despliegue aislada: inspector, búsqueda, apertura y cancelación de geometría, fondo PNOA sin cambio de viewBox, estabilidad durante la sesión, transferencia del filtro Metro de Analizar a Planificar y creación de una versión recuperable. Sin errores de consola observados. No se modificaron proyectos del dominio principal.

Verificación adicional de inclusión en cálculos: importación de un proyecto sintético con L11 norte/sur, estación intermedia de L9 y línea nueva. Se verificaron exclusiones independientes, mapa idéntico tras cambiar solo la inclusión, ampliación sur oculta e incluida, resultados de Analizar y Planificar, deshacer y recuperación tras recargar. Una modificación de frecuencia de L11 persistió usando el modelo derivado. El proyecto de prueba se abrió únicamente en el dominio aislado del despliegue.

Quedan para fases posteriores los objetos persistentes de actuación, recorridos guiados, paneles redimensionables y ampliaciones del análisis y la publicación.

### Corrección de horarios en comparaciones (53)

La comparación conserva la fase del servicio existente en ambos sentidos al ampliar una cabecera. Los tramos nuevos se añaden alrededor del horario base sin reprogramar las estaciones existentes. Se mantienen los tiempos de referencia de Cercanías en tramos comunes. No se modifican proyectos ni datos guardados. Regresión Colombia–Santiago Bernabéu: 15,289984 minutos en ambas redes; prueba inversa y ampliaciones en ambos extremos.

### Auditoría de tiempos en toda la red (54)

Se revisan todos los pares origen–destino de la red incluida, con propuestas y con ampliaciones sintéticas en los dos extremos de todas las líneas abiertas, en punta/valle, con medianas de Cercanías y cerca de la apertura/cierre. Se comparan los nodos y paradas intermedias, coordenadas y parámetros operativos de cada itinerario.

La auditoría detectó y corrigió dos casos adicionales: el motor avanzado no recibía el reloj común; la inserción de una estación podía desplazar las esperas posteriores. El motor usa ahora la misma referencia por defecto en todas las vistas y reparte el tiempo del intervalo existente entre las nuevas estaciones intermedias, sin inventar cambios de velocidad o parada. No cambia la distancia usada en las métricas de oferta ni añade penalizaciones de parada no configuradas.

Las pruebas contrastan también la primera/última salida y duración de cada arco de servicio existente con ampliaciones e inserciones simultáneas. Proyectos, propuestas, visibilidad, inclusión y accesos manuales se conservan. Auditoría exhaustiva: `node --run test:network-times`. Regresiones rápidas: `node --run test`.

Se comprueban además inserciones en el inicio y cierre de las líneas circulares (L6/L12). Se corrige el seguimiento de la estación repetida al cerrar el bucle y se ignoran errores de acumulación menores de 0,1 microsegundos al alcanzar exactamente una salida, evitando perder un tren por redondeo numérico.

### Rendimiento de isócronas (55)

La descarga pasa de 21.414.746 a 11.786.266 bytes (-45 %). El formato compacto restaura exactamente todos los identificadores OSM, coordenadas, tiempos, sentidos y accesos; no elimina calles ni barreras. Los datos se descargan en paralelo y se guardan en la caché del navegador con versión. El grafo usa índices tipados; la caché de recorridos se limita a 16 MiB de presupuesto estimado. Ambas alternativas se procesan por estación para reutilizar su recorrido.

Se evita crear grandes cadenas SVG para las áreas, se compacta la geometría resultante en arrays y se dibuja solo lo visible con una resolución adaptada a la pantalla. Las imágenes viajan como Blob, con revocación de las URL anteriores. Las solicitudes antiguas de cálculo/zoom se cancelan y solo se publica un par completo actual/propuesto. Los cambios de zoom actualizan las imágenes sin reconstruir todas las líneas y estaciones. Se muestra progreso y no se calculan áreas cuando están desactivadas o en la vista de ahorro.

Pruebas: igualdad exacta del formato sobre 986.457 nodos y 1.138.535 aristas; mismos resultados en 50 redes/alternativas con sentidos y recortes; corrupción/truncado; cancelación y pares atómicos; descarte de calles fuera de pantalla. Se conservan proyectos y accesos manuales.

### Fondos, carreteras y detalle por zoom (56)

Se añaden OSM Mapnik y gris, con peticiones solo de las teselas visibles, caché HTTP normal, atribución y reproyección por 32 franjas de Mercator a la proyección local. El fondo se mueve en el mismo ciclo que la red, reutilizando la imagen mientras se actualiza. Se conserva PNOA y la selección anterior de cada proyecto.

La densidad es un PNG indexado local de 274.574 bytes generado desde el COG público GHS_POP_E2020_GLOBE_R2023A_4326_3ss_V1_0.tif (JRC/CIESIN, CC BY 4.0). La población por celda se divide por la superficie geográfica de cada celda para expresar hab./km². Recorte [-4.5004,39.7996,-2.7996,41.2004] aproximado; año, resolución, cita y umbrales figuran en population-density56.json. No se reutiliza el servidor de teselas ni el diseño de Luminocity.

roads56.json contiene los ejes OSM solicitados, simplificados visualmente a 8 m, con etiquetas que evitan cajas de estaciones. Es una capa independiente, inactiva por defecto en proyectos antiguos. El cálculo peatonal no utiliza estos ejes simplificados.

El dibujo de isócronas introduce niveles de resolución por escala, deduplicación de segmentos subpíxel y un índice espacial sobre los intervalos ya calculados. Nunca se unen calles distintas, se rellenan celdas, se suavizan barreras ni se modifican tiempos o proyectos. Los bordes de intervalos se dibujan en sus coordenadas reales.

Pruebas: proyección y continuidad de teselas; clasificación y ámbito de densidad; doce referencias de carretera; restauración compatible; niveles de detalle; descarte espacial sin perder segmentos visibles; pruebas previas de ríos, sentidos, cancelación y conservación de proyectos.
