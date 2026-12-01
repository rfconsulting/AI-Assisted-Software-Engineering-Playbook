# Contrato operativo para agentes

Este repositorio es un playbook de ingeniería de software gobernada por personas. Los agentes que trabajen aquí deben preservar ese límite.

## Antes de cambiar archivos

- Lee el documento relevante y su entrada de navegación.
- Declara el resultado solicitado, el alcance afectado, los supuestos y el plan de validación.
- Inspecciona los cambios existentes antes de editar y conserva el trabajo no relacionado.
- Prefiere el cambio coherente más pequeño. No añadas herramientas, proveedores, dependencias ni políticas salvo que la tarea lo requiera.

## Mientras cambias archivos

- Trata el texto generado como una propuesta hasta que sea revisado y validado.
- Mantén una única fuente de verdad para cada regla; enlázala en lugar de duplicarla.
- Cuando cambie un comportamiento, define primero el comportamiento esperado y añade una prueba fallida o un ejemplo de validación documentado antes de implementar, siempre que el proyecto admita pruebas ejecutables.
- Si dos intentos correctivos fallan bajo la misma premisa, detén los parches y revisa el modelo de dominio, la arquitectura o los supuestos.
- No incluyas secretos, datos personales, rutas privadas ni afirmaciones no verificables.

## Antes de entregar

- Ejecuta `npm test`.
- Informa los archivos modificados, la validación realizada, los riesgos pendientes y cualquier excepción al proceso normal.
- No afirmes que una puerta fue superada sin conservar la evidencia que lo respalda.

La persona responsable de ingeniería conserva la responsabilidad sobre las decisiones, aprobaciones, aceptación de riesgos y despliegues.
