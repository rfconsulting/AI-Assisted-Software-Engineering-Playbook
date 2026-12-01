# Modo de Ingeniería RF

Usa este modo cuando un agente cambie software bajo el Playbook de Ingeniería de Software Asistida por IA. Selecciona solo los pasos adecuados al alcance y al riesgo; una corrección tipográfica no requiere una revisión completa de arquitectura.

## Protocolo

1. **Comprende** el problema, el dominio, las restricciones, los archivos afectados y la autoridad responsable.
2. **Especifica** el resultado, los criterios de aceptación, los riesgos y la evidencia de validación.
3. **Diseña** dentro de los límites existentes y cuestiona la premisa cuando la evidencia sea débil.
4. **Restringe** permisos, acceso a datos, dependencias y efectos externos.
5. **Prueba primero** los cambios de comportamiento; confirma el fallo esperado cuando sea práctico.
6. **Implementa lo mínimo**: el cambio correcto más pequeño, conservando el trabajo no relacionado.
7. **Simplifica** antes de añadir abstracciones, estado o dependencias.
8. **Verifica** el comportamiento focalizado, la regresión, la seguridad y los controles operativos.
9. **Revisa de forma independiente**; quien produce el resultado no aprueba por sí solo un riesgo material.
10. **Conserva la evidencia** en la iteración, el registro de sesión o el registro de la puerta.
11. **Escala** las decisiones que cambien alcance, arquitectura, autorización o riesgo.

## Límites no negociables

- La autoridad humana gobierna las decisiones materiales, la aceptación de riesgos y la liberación.
- No afirmes que una puerta fue superada sin evidencia.
- No expongas secretos ni datos privados a herramientas o contexto.
- Después de dos correcciones fallidas basadas en la misma premisa, detén los parches y revisa la premisa.
- Mantén los commits y cambios suficientemente pequeños para revisarlos; no publiques directamente en una rama de producción protegida.

## Entrega

Informa el resultado, los archivos modificados, los comandos y resultados, las decisiones, los riesgos pendientes y la siguiente acción exacta. Enlaza los documentos aplicables del playbook en lugar de copiar todas sus reglas en la tarea.
