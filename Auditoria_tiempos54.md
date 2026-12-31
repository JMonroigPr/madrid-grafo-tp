# Auditoría de tiempos de viaje

La red incluida en el editor tiene 344 estaciones existentes. La auditoría usa copias en memoria del modelo y no lee ni escribe los proyectos guardados en el navegador.

## Resultado

- 812.048 comparaciones origen–destino en doce combinaciones de red, hora y operación.
- 661.482 viajes con el mismo itinerario detallado y los mismos parámetros de servicio: cero diferencias superiores a 0,00000001 minutos.
- 90.928 comprobaciones de arcos dirigidos de servicio, con ampliaciones en ambos extremos e inserciones intermedias simultáneas, incluidas las líneas circulares: se conservan duración, primera salida y última salida de los tramos que siguen iguales.
- Regresión de inserción en L9: 825 viajes comprobados, 822 con el mismo itinerario; cero diferencias artificiales después de la corrección. La prueba detectaba 66 diferencias antes.
- Colombia–Santiago Bernabéu: 15,289984 minutos en ambas redes, un transbordo, sin ahorro artificial.

Se prueban punta y valle; las 08:00, 13:17, 23:20 y 05:30; transbordos de 0, 2 y 5 minutos; redes conjunta, Cercanías y Metro/Ligero; y tiempos de referencia de Cercanías. Las ampliaciones de prueba cubren ambos extremos de todas las líneas abiertas. Las inserciones se prueban al principio y al final, incluyendo el cierre circular.

## Correcciones

1. Unificar el horario de referencia de accesibilidad y análisis avanzado.
2. Repartir el tiempo existente entre los nuevos subtramos de una estación intermedia, evitando desplazar los horarios posteriores.
3. Reconocer correctamente la estación repetida en el cierre de una línea circular.
4. Ignorar el ruido numérico inferior a 0,1 microsegundos en una salida exacta para no perder un tren por redondeo.

La inserción intermedia no añade por defecto una nueva hipótesis de tiempo de parada. Se conservan las condiciones de operación del modelo. Los resultados son estimaciones, no una validación de horarios reales.

## Conservación y reproducción

Las pruebas verifican que el escenario serializado no cambia. No se modifican nombres, geometría, accesos, visibilidad, inclusión ni datos de propuestas. Las comprobaciones cubren el modelo disponible en el repositorio y las variaciones de prueba indicadas; no presuponen haber inspeccionado todos los proyectos privados del navegador.

- Regresiones y conservación: `node --run test`.
- Comparación exhaustiva: `node --run test:network-times`.
- Resultados: `auditoria-tiempos54.json`, `auditoria-horarios54.json` y `auditoria-intermedia54.json`.
