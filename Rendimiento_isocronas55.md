# Rendimiento de áreas peatonales

La optimización conserva exactamente los 986.457 nodos, 1.138.535 aristas, sus coordenadas, tiempos, sentidos e identificadores OSM, además de todos los accesos del modelo. No se eliminan caminos ni se reemplazan por círculos.

| Medida | Antes | Después |
|---|---:|---:|
| Descarga | 21,4 MB | 11,8 MB |
| Preparación del grafo, prueba local | 1857 ms | 1087 ms |
| Cálculo de ambas alternativas, prueba local | 21870 ms | 6788 ms |
| Heap retenido tras GC, prueba local | 2102 MiB | 237 MiB |
| Memoria residente al medir, prueba local | 2825 MiB | 1189 MiB |

La prueba local usa Node y el mismo grafo completo con tiempos sintéticos por distancia desde Atocha para las 346 estaciones, sin descargar ni rasterizar en el navegador. No representa una garantía de tiempo en todos los dispositivos. Los números de aristas alcanzadas por banda son idénticos antes y después; se documentan en rendimiento-isocronas55.json.

Se descargan las dos partes en paralelo y se guardan con versión en la caché del navegador. La caché de recorridos usa un presupuesto estimado de 16 MiB. Los cálculos de áreas usan máximos por extremo de arista, en lugar de millones de objetos y listas, preservando los intervalos parciales y desconectados.

Solo se dibujan calles visibles, con resolución adaptada a la pantalla. Las imágenes se envían como Blob y se liberan al sustituirlas. Las solicitudes antiguas de cálculo/zoom se cancelan; las dos alternativas se publican completas y juntas. El usuario ve progreso y puede seguir explorando.

La actualización no migra ni cambia los proyectos, propuestas o accesos manuales. Las áreas no se calculan si están desactivadas o si se muestra el ahorro.

Validación: formato compacto exacto sobre toda la red, 50 comparaciones de cobertura, límites y sentidos, pruebas existentes de ríos y pasos, cancelación, imágenes completas, caché limitada, zonas fuera de pantalla y conservación de proyectos.

Reproducir: node --run test y node --run benchmark:isochrones.
