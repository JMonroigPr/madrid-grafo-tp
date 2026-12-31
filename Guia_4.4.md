# Madrid · Editor ferroviario 4.4

Abre Madrid_v4.4.html en un navegador de escritorio actualizado. Las capas están incluidas en el archivo. Para continuar un proyecto de la 4.3.1, exporta su JSON desde esa versión e impórtalo en la 4.4. Conserva el original para volver a abrirlo con la versión anterior. El guardado del navegador es local y puede depender del navegador y de la ruta del archivo.

## Probar una conexión

1. Duplica el escenario que quieras estudiar. Elige **Geográfico** bajo el selector de escenarios. En móvil usa el botón de la barra superior.
2. Busca Alonso Martínez. Selecciona la estación existente para aprovechar sus correspondencias. Comprueba en la ficha qué servicios ya paran allí.
3. Pulsa **Añadir conexión**, elige C3 y el tramo entre Sol y Nuevos Ministerios. Marca también las ramas de C4 que aparezcan en el tramo compartido. Si el escenario ya incluye esa parada, prueba con la red base.
4. Ajusta la posición con **Mover en mapa** o escribe la latitud y la longitud en grados decimales. **Guardar aquí** aplica el cambio al escenario activo. **Usar posición común** recupera las coordenadas del proyecto. La posición de la estación en el esquema se conserva.
5. En **Planificar**, compara ambos escenarios con los mismos parámetros. Revisa los servicios excluidos por falta de coordenadas. **Deshacer** revierte la última edición del escenario.

Para crear una estación, pulsa **+ Estación** y después el punto del mapa. La estación queda aislada hasta incorporarla a un servicio. Su primera posición esquemática es orientativa. Si la creas dentro del diálogo de conexión entre dos paradas georreferenciadas, revisa el punto medio estimado antes de simular.

## Definir el recorrido geográfico

En la barra de capas de **Geográfico**, selecciona **Fondo → Ortofoto / satélite · IGN (PNOA)** para ver la fotografía aérea del terreno bajo la red. Ajusta **Opacidad** para mantener legibles los servicios y las estaciones. **Sin fondo** recupera el plano claro. El fondo sigue el encuadre al ampliar y desplazar; necesita conexión a internet y no requiere cuenta ni clave de API. Si el servicio no responde, puedes pulsar **Reintentar fondo** y continuar editando la red. El proveedor y la opacidad se conservan en el proyecto JSON. La atribución PNOA / IGN / CNIG, CC BY 4.0 scne.es, aparece a pie de mapa. Es una capa de referencia de la vista del editor; los planos vectoriales exportados y el GeoJSON no incorporan la fotografía.

El fondo cargado se desplaza y escala simultáneamente con la red durante el arrastre y el zoom. La descarga de una imagen con el nuevo encuadre se realiza después de la interacción; mientras llega, la fotografía anterior permanece alineada.

En **Geográfico**, selecciona una línea y elige **Editar** en el tramo entre dos estaciones del panel de propiedades. También puedes hacer doble clic en el trazado. El mapa se ajusta al tramo.

Pulsa el mapa para añadir puntos intermedios y arrastra los cuadrados para moverlos. Al seleccionar un punto puedes modificar su latitud y longitud o eliminarlo. Los extremos permanecen vinculados a las estaciones. **Guardar recorrido** aplica el cambio al escenario activo; **Cancelar edición** descarta el borrador. Puedes deshacer y rehacer el guardado.

El recorrido se comparte entre los servicios que unen ese mismo par de estaciones dentro del escenario. Se conserva en el JSON del proyecto, se incluye en el GeoJSON y en los planos geográficos exportados. Para verlo, mantén activada la capa **Trazados**. La simulación sigue usando su modelo de tiempos; editar estos puntos modifica la cartografía y su longitud, sin añadir paradas.

Al prolongar una línea existente con **Añadir conexión → Prolongar desde…**, se crea un escenario **Ampliación [línea]** que conserva la red de partida. La línea ampliada aparece en **Escenario propuesto**, pero solo sus tramos nuevos se representan como propuestos y discontinuos; el recorrido existente conserva su color y estilo. Esta distinción también se guarda en el JSON y el GeoJSON y se aplica a los planos exportados. Las nuevas prolongaciones de un servicio que ya es propuesta se añaden al escenario activo. También se reconoce una prolongación al añadir cabeceras desde **Editar recorrido y paradas**, manteniendo el recorrido original.

En **Propuestas** aparece una entrada por cada modificación detectada respecto a la red de partida: ampliaciones en cada extremo y estaciones intermedias añadidas. Las ampliaciones norte y sur de una misma línea se controlan por separado. La casilla **Mostrar** afecta solo al mapa y a las salidas gráficas; ocultar una estación intermedia conserva el trazado existente. La casilla **Incluir en cálculos** decide su participación en Analizar y Planificar. Las líneas completas mantienen su casilla principal de visibilidad. Ambas decisiones se guardan por escenario en el JSON.

La casilla **Todas las ampliaciones**, al inicio de **Escenario propuesto**, controla conjuntamente los tramos nuevos de todas las líneas ampliadas del escenario activo. No cambia las casillas principales de las líneas ni la visibilidad de su recorrido existente. Muestra un estado intermedio si solo algunas ampliaciones están activadas; al pulsarla en ese estado se muestran todas. Se desactiva cuando el escenario no contiene ampliaciones. Puedes seguir ajustando cada ampliación por separado.

Pulsa **Renombrar** junto a una propuesta para asignarle un nombre, por ejemplo «L11 norte», «L11 sur» o «Nueva estación de L9», y confirma con **Guardar nombre**. Cada propuesta conserva su nombre de forma independiente en el escenario y en el JSON del proyecto. Puedes deshacer el cambio. Para recuperar el nombre automático, guarda el campo vacío. El nombre de la línea y los nombres de las estaciones se editan por separado.

## Lectura y exportación

- Pulsa una línea para consultar su longitud y el desglose por tramo. **Medir** suma las distancias rectas entre clics. Selecciona estaciones para ajustar los extremos.
- Las líneas discontinuas indican tramos sin trazado de referencia o servicios configurados con ese estilo. Los municipios y los tramos del Manzanares son capas orientativas. La proyección local está centrada en Madrid.
- **Publicar plano** parte de la vista geográfica actual. Permite generar SVG, PNG y PDF. Utiliza el mismo encuadre para comparar escenarios.
- **Exportar GeoJSON** incluye estaciones ubicadas y segmentos de los servicios visibles. El campo missing recoge identificadores sin posición. Para conservar escenarios, estilos y capas guarda el proyecto JSON completo.
- **Importar GeoJSON** acepta coordenadas WGS84 en orden [longitud, latitud]. Un Point con properties.id conocido actualiza la estación. También se busca por nombre exacto con name o nombre. Un nombre nuevo crea una estación sin servicio.
- Un LineString con propiedades from y to puede definir la geometría de un tramo existente entre dos identificadores. Ordena los vértices desde from hasta to y sitúa los extremos a menos de 100 m de las estaciones. Omite source al importar un trazado propio. Las líneas sin esos campos y los contornos de polígonos forman una capa auxiliar que sustituye a la anterior.
- La simulación conserva su modelo de tiempos. Las longitudes de la ficha geográfica se calculan sobre trazados simplificados y pueden diferir de las distancias usadas para estimar tiempos.

## Procedencia

Trazados adaptados de los datos abiertos del CRTM (GTFS de Cercanías y Metro Ligero, y [M4_Red](https://services5.arcgis.com/UxADft6QPcvFyDU1/arcgis/rest/services/M4_Red/FeatureServer/4) de Metro). Límites municipales del [IGN](https://www.ign.es/wfs-inspire/unidades-administrativas) e hidrografía del [SCNE](https://servicios.idee.es/wfs-inspire/hidrografia). Se simplificaron las geometrías y se ajustaron los extremos a las estaciones del editor. La red de partida es la de la versión 4.3.1. Los escenarios de propuesta son hipótesis de estudio.

## Verificación

Las pruebas son opcionales. Ejecuta cada script Pruebas_*.py incluido en el ZIP junto al HTML, con Python 3, Playwright y Chromium disponibles. Usan un navegador aislado con la página servida en memoria.
# Mejoras por fases: confianza y espacio de trabajo

## Tiempos y accesibilidad

La vista principal **Tiempos y accesibilidad** compara un escenario de trabajo consigo mismo: **Actual** excluye sus propuestas y **Con propuestas** aplica las incluidas en cálculo. Conserva la red existente, sus velocidades e intervalos. No cambia la visibilidad del editor ni modifica el escenario para crear la referencia Actual.

1. Elige el escenario y busca un origen. Puedes usar una estación seleccionada en el editor, la acción **Tiempos desde aquí**, o **Elegir origen en mapa**.
2. Ajusta la hora y despliega **Propuestas** para incluir actuaciones individuales o todas. Esas decisiones se guardan por escenario y se pueden deshacer.
3. Alterna **Actual**, **Con propuestas**, **Ahorro** y **Comparar**. Las áreas de color muestran los corredores de calles alcanzables en 15, 30, 45 y 60 minutos desde accesos peatonales conectados en OpenStreetMap. Solo se puede cruzar un río o una vía por una conexión existente en esa red; los cruces geométricos no crean conexiones. El paseo final está limitado a 15 minutos, a 4,5 km/h (3 km/h en escaleras), con 2 minutos estimados de salida por acceso. Las plataformas de superficie conectadas parten de 0 minutos. Desmarca **Áreas de color** para ver solo los puntos; la preferencia se guarda. En Ahorro puedes colorear por minutos o porcentaje. El zoom y desplazamiento se sincronizan en la comparación.
4. La tabla muestra minutos actuales y con propuestas, minutos ahorrados, reducción porcentual y transbordos del viaje más rápido. Busca y ordena destinos; pulsa una estación o una fila para consultar ambos itinerarios.

**Accesos peatonales y cobertura** dispone de datos conectados para las **344 estaciones existentes** del modelo. Combina los accesos del CRTM con entradas y andenes de OpenStreetMap. Los enlaces locales se comprueban contra ríos, vías, muros y edificios; las salidas desde isletas de Metro Ligero utilizan los pasos ferroviarios cartografiados. El informe enlazado muestra procedencia y tipo de cada acceso. Las estaciones sin acceso válido en un proyecto personalizado se indican y no generan áreas. Para añadir un acceso, elige la estación, pulsa **Añadir acceso en calle** y selecciona un nodo de la red dibujada. Puedes definir varios accesos y restaurar la asociación OSM. Se guardan en el escenario y en el JSON, con deshacer/rehacer. Al mover una estación más de 40 metros hay que revalidar su acceso. En una estación propuesta, el acceso definido es una hipótesis. Berrocales–Ahijones y El Cañaveral tienen accesos **provisionales** de estudio a calles existentes, con su tiempo de enlace supuesto incluido y sin atravesar barreras cartografiadas. Se señalan en pantalla y se pueden desactivar con **Accesos provisionales para estaciones futuras**. Este control no desactiva ni sustituye los accesos manuales guardados.

La red de calles es un extracto local de OpenStreetMap publicado con el editor, no un servicio en tiempo real. Un vacío puede indicar datos incompletos; los corredores no son parcelas completas ni una garantía de ausencia de barreras u horarios de cierre no cartografiados. El motor respeta permisos peatonales explícitos y excluye accesos privados, cerrados o con restricciones condicionales no resueltas. No es un perfil específico para silla de ruedas. El cálculo y dibujo se ejecutan en segundo plano. Los enlaces a pie entre estaciones de esta vista se validan sobre la misma red; Análisis avanzado conserva sus parámetros y enlaces anteriores.

La reducción es `(actual − propuesto) / actual × 100`. Se muestra **Nueva conexión** cuando antes no había viaje, sin porcentaje; los destinos inaccesibles y el origen no generan divisiones por cero. Los valores negativos indican empeoramiento. El ahorro medio usa solo destinos comunes con viaje y excluye el origen.

**Condiciones del viaje** reúne redes, punta/valle, margen de transbordo y umbral del resumen. El cálculo usa distancia entre estaciones ×1,15, velocidad comercial e intervalos; incluye espera inicial y transbordos. Es una estimación, sin horarios GTFS en esta comparación. Los transbordos mínimos posibles pueden ser distintos de los del viaje más rápido.

**Exportar CSV** descarga todas las estaciones con las hipótesis y propuestas utilizadas. El origen, la hora y las preferencias de comparación, incluido el uso de accesos futuros provisionales, se conservan en el proyecto JSON. Los accesos manuales, coordenadas, nombres, geometrías, propuestas y decisiones de inclusión y visibilidad existentes no se migran ni se sobrescriben al actualizar la cobertura.

Las herramientas anteriores permanecen en **Análisis avanzado**: **Analizar** mantiene conectividad, transbordos mínimos, matriz, centralidad, balance y dependencia; **Planificar** mantiene territorio, itinerarios, oferta/capacidad, GTFS, alternativas, franjas, contraste, enlaces y datos.

## Organización del editor

- **Interfaz compacta:** Proyecto reúne Mis proyectos, importar/exportar JSON, crear versiones, GeoJSON, ayuda y restauración. Planificar, Analizar, Publicar, deshacer/rehacer y Buscar siguen visibles.
- **Crear o ampliar** despliega Línea, Estación y Añadir conexión. En Red, Cercanías y Metro son secciones plegables; los botones de red abren la sección correspondiente.
- En **Capas**, el fondo, las capas del esquema, el estilo y la leyenda se agrupan en desplegables. **Ajustes de trazado**, junto a las herramientas del esquema, contiene ángulos, ajuste a retícula y bloqueo de zonas.
- **Propiedades** aparece al seleccionar un elemento y se puede abrir o cerrar con el botón del mapa. Los campos secundarios y las acciones adicionales se despliegan por nombre; la edición de geometría conserva visibles sus acciones de guardar y cancelar.
- En Propuestas, los controles individuales de mapa y cálculo siguen visibles. **Controles conjuntos** reúne las acciones globales y **Nombre y edición** contiene las acciones secundarias de cada propuesta. Buscar (Ctrl+K) también localiza herramientas y accesos a estos grupos.

- **Red / Propuestas / Capas** separan la lista de servicios, las actuaciones y la configuración visual. El fondo IGN y su opacidad están en Capas.
- Cada propuesta tiene dos controles independientes: **Mostrar** cambia su visibilidad y **Incluir en cálculos** decide si participa en Analizar y Planificar. Una propuesta puede estar oculta e incluida, o visible y excluida.
- **Incluir todas las propuestas en cálculos**, al principio de Propuestas, actúa sobre todas las actuaciones del escenario activo: ampliaciones, estaciones intermedias y líneas nuevas. No modifica ninguna casilla de visibilidad ni la red existente. Si solo algunas propuestas están incluidas, muestra un estado intermedio; al pulsarla se incluyen todas. Se desactiva cuando no hay propuestas. La operación se puede deshacer de una vez y conserva las decisiones individuales en el JSON.
- Excluir una ampliación conserva el recorrido existente; las ampliaciones de cada extremo se controlan por separado. Excluir una estación intermedia reconecta sus vecinas en el cálculo. Una estación compartida puede seguir atendida por otro servicio incluido. Excluir una línea completamente nueva retira ese servicio del cálculo.
- Las decisiones se guardan por escenario, se pueden deshacer y se conservan al duplicar, exportar e importar JSON. Los proyectos antiguos incluyen todas sus propuestas por defecto. No se eliminan estaciones ni geometrías: puedes volver a incluirlas.
- Analizar y Planificar muestran qué propuestas incluyen A y B; los CSV de resultados conservan ese contexto. Los mapas de cálculo representan la red incluida. El filtro explícito de servicios visibles sigue filtrando líneas completas; para separar totalmente cálculo y mapa, elige Todas las redes, Metro o Cercanías. Horarios GTFS consulta horarios publicados y no aplica estas decisiones a los datos externos.
- **Guardado local** indica almacenamiento en este navegador. Púlsalo para abrir proyectos y recuperar versiones. **Crear versión** conserva una copia local; Exportar JSON genera una copia transportable.
- Analizar y Planificar recuerdan los mismos escenarios A/B y redes en el proyecto. Sus metodologías siguen siendo diferentes: conectividad frente a estimaciones operativas.
- El inspector de línea tiene **Resumen / Paradas / Geometría**. Paradas y orden cambia la secuencia del servicio. Geometría permite buscar un par de estaciones y editar puntos intermedios sin tapar el mapa.
- En geografía y publicación, los tramos rectos sin geometría de referencia usan puntos; las propuestas y discontinuos configurados usan guiones. Consulta la fuente del tramo y la leyenda en Capas.


La comparación y el análisis avanzado conservan el mismo horario de referencia de la red existente al añadir ampliaciones. Una estación intermedia reparte el tiempo del intervalo original entre los nuevos subtramos; el modelo no añade por defecto un tiempo de parada adicional. Los tiempos siguen siendo estimaciones.

Las áreas peatonales usan datos compactos y caché local de calles. La primera apertura descarga unos 11,8 MB; las siguientes reutilizan la descarga si el navegador conserva su caché. Los cambios de origen muestran progreso; las áreas actuales y propuestas se actualizan juntas al terminar. Al mover o ampliar el mapa se reutiliza el cálculo y solo se vuelve a dibujar el área visible. Desactivar «Áreas de color» evita cálculos de superficies adicionales, conservando los tiempos y transbordos.

En Geográfico → Capas → Fondo se puede elegir Sin fondo, PNOA, OpenStreetMap (Mapnik), OpenStreetMap gris o Densidad de población GHSL 2020. La opacidad afecta solo al fondo. La densidad muestra habitantes/km² con una leyenda desplegable; procede de un recorte local de GHSL R2023A a 3 segundos de arco (~70 × 93 m en Madrid), con fuente y año visibles. No depende del servidor de Luminocity.

En el mismo panel, «Autovías y autopistas» activa M-30, M-40, M-50, M-607, A-1 a A-6, A-42 y R-5. Sus ejes grises y etiquetas son referencias visuales OSM y no alteran rutas ni accesos peatonales. La capa está desactivada por defecto en proyectos anteriores.

Las áreas peatonales adaptan automáticamente su resolución al zoom y usan un índice espacial al acercarse. La simplificación es solo de dibujo: no cambia la red, no rellena huecos entre orillas, no traza nuevos atajos y conserva los intervalos parciales alcanzados.
