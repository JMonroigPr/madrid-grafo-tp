# Madrid · Editor de transporte público

Editor ferroviario 4.4 para explorar la red de Madrid, modificar estaciones y servicios, comparar escenarios y exportar planos y proyectos.

## Uso

Usa el [editor publicado](https://madrid-grafo-tp.vercel.app/) o sirve esta carpeta por HTTP en un navegador actualizado. El HTML conserva el núcleo autónomo, pero las calles peatonales, su trabajador, la densidad de población y las carreteras necesitan archivos externos de esta carpeta. Abrir únicamente el HTML con `file://` no permite todas las funciones. Consulta [la guía de uso](Guia_4.4.md).

Los proyectos se guardan en el almacenamiento local de cada navegador. No se sincronizan entre dispositivos ni se suben a un servidor. Usa **Exportar JSON** para conservar una copia y **Importar** para recuperarla. Al pasar de un archivo local a la web, exporta primero el proyecto e impórtalo en la nueva dirección.

## Publicación en Vercel

Importa este repositorio en Vercel. El archivo `vercel.json` configura el despliegue estático:

- Framework: **Other**.
- Comando de compilación: `node scripts/build.mjs`.
- Directorio de salida: `public`.
- Sin variables de entorno ni dependencias de ejecución.

La compilación copia el editor original a `public/index.html`, de modo que se abre en la raíz del sitio. También publica la plantilla CSV. La memoria PDF y los scripts de pruebas no se incluyen en el sitio.

Para generar los archivos localmente, con Node.js 22 o superior:

```sh
node scripts/build.mjs
```

## Verificación

Con Node.js 22 o superior: `node --run test`. Para revisar de forma exhaustiva la consistencia de tiempos: `node --run test:network-times`. La compilación comprueba la revisión declarada antes de preparar los recursos.

Los scripts `Pruebas_*.py` existentes verifican el editor con Python 3, Playwright y Chromium. Consulta sus cabeceras para los requisitos.

## Tiempos y accesibilidad · revisión 61.3

La **Base del proyecto** deriva del escenario seleccionado excluyendo las propuestas. Conserva sus ediciones manuales y operación; no representa una instantánea oficial inmutable. «Referencia y método» enumera las omisiones y cambios de parada compartidos respecto al catálogo. Los tiempos se estiman con distancias, velocidades e intervalos; consultar GTFS es una herramienta independiente.

La comparación inicial es provisional hasta preparar las conexiones a pie, incluso con las áreas desactivadas. El CSV se habilita tras esa preparación y registra revisión y estado; una cobertura incompleta se indica como parcial. Las áreas tienen su propio estado de dibujo. Los informes de trazados de la fase 58 son históricos, anteriores a las correcciones de paradas de las fases 59/60.

Los mapas ocupan una fila completa; «Destinos e itinerarios» se puede plegar. Los anchos de red e inspector se ajustan en «Espacio de trabajo», en Capas, y se guardan por navegador. El botón de revisión avisa de nuevas versiones; antes de recargar exige terminar el borrador y guardar correctamente el proyecto.

## Datos

La guía describe la procedencia de las geometrías y referencias de CRTM, IGN y SCNE. Los escenarios de propuesta son hipótesis de estudio; este editor no es un servicio oficial de información de transporte.

## Revisión 62.1

Selecciona un destino en Tiempos y accesibilidad para consultar una alternativa con menos transbordos (si añade como máximo 60 minutos), o desplegar la comparación de salidas ±15 minutos. La tabla y las áreas siguen usando el viaje más rápido.

**Guardar copia del análisis** genera un JSON importable con el proyecto completo, resultados, condiciones, operación y versiones de fuentes. No sube el proyecto a ningún servidor. Los resultados archivados se conservan; al importar y abrir la vista se recalcula con la aplicación y datos disponibles. Consulta [el alcance y las comprobaciones](Mejoras_producto62.md).

La compilación ejecuta `node --run test` antes de copiar los recursos. Para sincronizar el módulo de análisis tras editarlo: `node scripts/sync-accessibility62.mjs`.

## Referencias congeladas · revisión 63.2

En **Tiempos y accesibilidad → Referencia y método**, pulsa **Fijar nueva versión** después de preparar las conexiones a pie. El selector recupera versiones anteriores o vuelve a la base derivada. La captura guarda la base del escenario sin propuestas; editar después la red, sus coordenadas, operación o trazados no modifica esa versión.

Las versiones se guardan en el proyecto y se conservan en JSON y copias del análisis. Los proyectos anteriores permanecen en modo derivado hasta que decidas fijar una referencia. Consulta [el alcance y la validación](Mejoras_referencia63.md), especialmente la conservación de los recursos peatonales externos para reproducir áreas antiguas.

El módulo se sincroniza con `node scripts/sync-reference63.mjs`. Los cambios peatonales se incorporan al HTML y al trabajador con `node scripts/sync-display56.mjs`.

## Calidad y rendimiento · revisión 64.2

El inspector de Geometría incorpora búsqueda, filtros de procedencia y paginación. Tiempos y accesibilidad añade «Rendimiento del cálculo» y procedencia de los accesos preparados. Las vistas idénticas comparten trabajo peatonal; cualquier diferencia mantiene cálculos independientes. Consulta [alcance y validación](Mejoras_calidad64.md).

## Exportación geográfica · revisión 65.1

En Exportar plano → Geográfico puedes elegir el mapa de fondo. La exportación adapta el campo visible a la proporción de salida, incorpora las imágenes y su atribución y avisa si el fondo no está listo. Consulta [alcance y validación](Mejoras_exportacion65.md).

La revisión **65.2** añade «Opacidad del fondo» en la exportación geográfica. Se conserva en cada encuadre guardado y se aplica también a los archivos descargados. Los encuadres anteriores mantienen el 100 % original.

## Carreteras y tamaño de estaciones · revisión 66.1

Exportar plano incorpora autovías y autopistas con opacidad independiente. «Tamaño de las estaciones» queda a la vista en Estilo y permite reducir también los intercambiadores. Los controles se conservan por encuadre y se aplican a las descargas. Consulta [alcance y validación](Mejoras_exportacion66.md).
