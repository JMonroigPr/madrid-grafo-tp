# Corrección de corredores contrastados con OpenRailwayMap

Se han añadido 22 referencias por línea y tramo, obtenidas de las relaciones de servicio de OpenStreetMap. Corrigen 16 tramos de Red actual y 19 de Propuesta completa, sin cambiar estaciones, paradas, servicios ni tiempos.

- CIVIS: nueve tramos, incluido el contorno Fuente de la Mora–Torrejón.
- C3/C4a/C4b: túnel Nuevos Ministerios–Sol, tanto sin parada en Alonso Martínez como con la parada propuesta.
- C2/C7/C10: Chamartín–Nuevos Ministerios, utilizando las vías de sus propias relaciones.
- L8: Nuevos Ministerios–Colombia.

## Comprobación antes y después

Distancia P95 interior al eje de la misma línea, en metros. Se muestrea cada ≤50 m y se excluyen hasta 100 m de cada extremo (20 % en tramos cortos). Un valor redondeado a cero no certifica exactitud absoluta: las nuevas geometrías proceden de esta misma referencia OSM. Se conservan las coordenadas representativas de estación; el enlace final al símbolo puede separarse de la vía. Los tramos pertenecientes a las relaciones que están etiquetados como apartadero se admiten para mantener la continuidad en las cabeceras; no se utilizan andenes como vías.

| Línea | Tramo | Antes P95 (m) | Después P95 (m) |
|---|---|---:|---:|
| C2 | Chamartín → Nuevos Ministerios | 292 | 0 |
| C3 | Nuevos Ministerios → Sol | 307 | 0 |
| C4a | Nuevos Ministerios → Sol | 307 | 0 |
| C4b | Nuevos Ministerios → Sol | 307 | 0 |
| C7 | Chamartín → Nuevos Ministerios | 292 | 0 |
| C10 | Nuevos Ministerios → Chamartín | 292 | 0 |
| CIVIS | Chamartín → Fuente de la Mora | 652 | 0 |
| CIVIS | Fuente de la Mora → Torrejón de Ardoz | 3197 | 0 |
| CIVIS | Torrejón de Ardoz → Soto del Henares | 69 | 0 |
| CIVIS | Soto del Henares → La Garena | 20 | 0 |
| CIVIS | La Garena → Alcalá de Henares | 15 | 0 |
| CIVIS | Alcalá de Henares → Alcalá de Henares-Universidad | 256 | 0 |
| CIVIS | Alcalá de Henares-Universidad → Meco | 15 | 0 |
| CIVIS | Meco → Azuqueca | 16 | 0 |
| CIVIS | Azuqueca → Guadalajara | 71 | 0 |
| L8 | Nuevos Ministerios → Colombia | 219 | 0 |

## Conservación de proyectos

Las referencias están incorporadas al editor y se consultan al dibujar, sin migrar ni reescribir los proyectos. Los trazados manuales/importados conservan prioridad, incluso en proyectos antiguos. Las estaciones con coordenadas personalizadas conservan su comportamiento. Las propuestas, su visibilidad y su inclusión en cálculos no cambian. Las correcciones cartográficas no alteran el motor de horarios ni el modelo inicial: se verifican sus huellas SHA-256 y las pruebas de tiempos, incluida Colombia–Santiago Bernabéu.

El contraste vuelve a cubrir las 29 líneas existentes y los 476 tramos de Red actual, además del escenario completo con propuestas. Los demás avisos del diagnóstico anterior no se corrigen automáticamente: requieren contraste adicional. La comprobación no accede a todos los proyectos privados del navegador.

[Visor de geometrías actualizado](Revision_trazados58.html) · [CSV completo](Auditoria_recorridos58.csv) · [Referencias y procedencia](rail-reference58.json)

Fuente: [OpenRailwayMap](https://www.openrailwaymap.org/) y [© OpenStreetMap contributors, ODbL](https://www.openstreetmap.org/copyright). Extracción: 2026-12-31T16:42:56Z. No se modifican los datos de OSM ni se copian teselas.

Reproducción: scripts/build-rail-reference58.mjs (extracción en caché), scripts/audit-railways58.mjs, scripts/build-rail-report58.mjs y scripts/check-rail-reference58.mjs.
