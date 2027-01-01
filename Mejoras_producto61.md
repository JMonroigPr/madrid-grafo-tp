# Revisión 61.3 · fases de mejora del producto

## Fase 1 · P0

- **Referencia explícita:** «Base del proyecto» sustituye la presentación ambigua de «Actual» en los controles principales. La comparación conserva las ediciones del usuario; «Referencia y método» detecta y enumera servicios omitidos y cambios de parada compartidos. El CSV documenta este alcance. No se convierte el catálogo inicial en una referencia oficial inmutable ni se restauran paradas sobre los proyectos del usuario.
- **Estados de cálculo:** provisional hasta preparar las conexiones a pie, preparado o parcial por coordenadas/accesos incompletos. El dibujo de áreas tiene un estado independiente. El CSV queda bloqueado mientras falten conexiones o haya un error peatonal. Se corrige el estado ocupado persistente al terminar la preparación con las áreas desactivadas.
- **Método visible:** estimación del modelo junto al título, supuestos accesibles sin buscar en análisis avanzado y desglose aditivo del itinerario en minutos a bordo, a pie y esperas/márgenes. Las horas se redondean para mostrar; los totales conservan segundos.
- **Revisión identificable:** distintivo 61.3, procedencia resumida y manifiesto de actualización. Una actualización posterior se ofrece al usuario, sin recarga automática; bloquea borradores pendientes y exige un guardado correcto antes de recargar.

## Fase 2 · disposición y UX

- Mapas a todo el ancho, tabla e itinerarios en una sección plegable inferior.
- Las selecciones del mapa no desplazan inesperadamente el contexto; un botón contextual permite ir al itinerario cuando se desea.
- Tarjetas, controles y tablas contenidos en móvil; el desplazamiento horizontal de la tabla se limita a su contenedor.
- Anchos de panel e inspector ajustables en «Capas → Espacio de trabajo», persistentes por navegador. Se conserva el atajo F para enfocar el mapa.
- Búsqueda por geometría, recorrido, trazado o puntos intermedios; Escape cierra la búsqueda.
- Selector de puntos intermedios para llegar a los campos de coordenadas mediante teclado. El borrador enumera los servicios afectados por la geometría compartida.
- «Exportar plano», «Oferta, horarios GTFS y datos» y «Conectividad y transbordos mínimos» explican la función de las acciones existentes.
- Manzanares como referencia ligera en los mapas de comparación. Informe geométrico de fase 58 marcado como histórico; documentación actualizada.

## Conservación y comprobaciones

No se cambia el formato de los proyectos, los modelos guardados, las propuestas, las elecciones de inclusión/visibilidad, los trazados manuales ni el motor de horarios. Solo los anchos de panel añaden preferencias locales independientes del proyecto. El diagnóstico de la referencia es de lectura.

La batería previa de 15 scripts finaliza correctamente; se añade `check-product61.mjs` con casos de omisión de San Fernando, parada en un punto de paso, servicio omitido, ausencia de mutación, estados de preparación y suma del desglose. La compilación ejecuta este control y comprueba la coincidencia entre revisión y manifiesto. Colombia–Santiago Bernabéu conserva 15,289984 minutos en ambas comparaciones; el sentido inverso conserva 14,045838.

## Fases posteriores de la auditoría

Quedan como evoluciones separadas: referencia congelada/versionada elegible por proyecto, alternativas con menos transbordos, revisión cartográfica de corredores aún no contrastados, medición de rendimiento en dispositivos físicos, extracción progresiva de módulos y cobertura CI completa, onboarding, análisis de sensibilidad, ponderación territorial, origen por dirección y paquete reproducible. No se presentan esas capacidades como implementadas en 61.3. La cobertura peatonal conectada tampoco certifica accesibilidad universal ni apertura de accesos.
