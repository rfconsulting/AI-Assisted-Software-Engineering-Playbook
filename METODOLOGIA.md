# Metodología operativa

## Cómo interpretar las etapas

Cada etapa define:

- **Entrada:** información mínima para comenzar.
- **Actividades:** trabajo humano y asistencia posible de IA.
- **Entregables:** evidencia que debe conservarse.
- **Criterio de salida:** condición verificable para avanzar.

El flujo no es una cascada rígida. Un hallazgo puede devolver la iteración a
una etapa anterior. Toda devolución debe actualizar los entregables afectados.

## Roles y responsabilidad

| Actor | Responsabilidad |
| --- | --- |
| Responsable de negocio | Define necesidad, prioridad y aceptación de valor. |
| Responsable técnico | Decide arquitectura, restricciones y aceptación de riesgo. |
| Equipo de desarrollo | Implementa, prueba, documenta y opera el cambio. |
| IA | Investiga, propone, transforma y revisa bajo instrucciones y supervisión. |
| Revisor humano | Contrasta resultados, evidencia y cumplimiento de criterios. |

La IA no aprueba entregables, acepta riesgos ni autoriza despliegues.

Las transiciones entre etapas se evalúan mediante [seis puertas de calidad](quality-gates/README.md). Los controles de arquitectura y operación se desarrollan en [Security and Trust Boundaries](playbook/security/README.md).

## 1. Problema de negocio

**Entrada:** necesidad, incidente, oportunidad o hipótesis.

**Actividades:**

- identificar personas y procesos afectados;
- investigar dispositivos, canales, condiciones de red y contexto físico de uso;
- identificar necesidades de accesibilidad, uso táctil o con una sola mano;
- separar síntomas de causas;
- establecer valor esperado y consecuencias de no actuar;
- declarar incertidumbres.

**Entregables:** brief, actores, contexto de uso, canales y métricas de resultado.

**Criterio de salida:** existe un problema comprensible y una persona
responsable de validar el resultado.

## 2. Análisis del dominio

**Entrada:** brief aprobado.

**Actividades:**

- modelar conceptos, reglas, estados y eventos;
- identificar fuentes de verdad y límites del sistema;
- registrar lenguaje ubicuo y casos excepcionales;
- reconocer datos sensibles y obligaciones.

**Entregables:** glosario, mapa de dominio, reglas e inventario de datos.

**Criterio de salida:** términos críticos y reglas principales no presentan
ambigüedades conocidas.

## 3. Investigación y antecedentes

**Entrada:** problema y dominio delimitados.

**Actividades:**

- revisar sistemas existentes y decisiones previas;
- consultar documentación primaria;
- comparar alternativas y costos;
- distinguir hechos, inferencias y supuestos.

**Entregables:** fuentes, alternativas, supuestos y preguntas abiertas.

**Criterio de salida:** las decisiones posteriores pueden rastrearse hasta
evidencia o supuestos explícitos.

## 4. Objetivos y alcance

**Entrada:** análisis e investigación.

**Actividades:**

- formular objetivos medibles;
- definir alcance y fuera de alcance;
- priorizar requisitos;
- establecer criterios de aceptación.

**Entregables:** objetivos, alcance, requisitos y criterios de aceptación.

**Criterio de salida:** el equipo puede explicar qué resultado entregará y qué
no intentará resolver.

## 5. Arquitectura y decisiones

**Entrada:** objetivos y restricciones iniciales.

**Actividades:**

- definir componentes, límites y flujos de datos;
- definir estrategia mobile-first y progressive enhancement cuando el contexto lo requiera;
- establecer presupuestos de viewport, peso, JavaScript, rendimiento y resiliencia;
- evaluar seguridad, privacidad, operación y evolución;
- comparar alternativas;
- documentar decisiones relevantes con ADR.

**Entregables:** mapa de arquitectura, ADR, modelo de amenazas, riesgos y presupuestos de experiencia aplicables.

**Criterio de salida:** las decisiones de alto impacto tienen contexto,
alternativas, consecuencias y responsable.

## 6. Restricciones y controles

**Entrada:** arquitectura propuesta.

**Actividades:**

- definir permisos y alcance por recurso;
- establecer gestión de secretos y datos;
- fijar compatibilidad, rendimiento y disponibilidad;
- definir dispositivos, viewports, interacciones, accesibilidad y condiciones de red soportadas;
- acordar estrategia de migración, respaldo y recuperación;
- definir acciones prohibidas para humanos y agentes.

**Entregables:** matriz de acceso, controles de seguridad, límites y política de
cambios.

**Criterio de salida:** las restricciones pueden comprobarse mediante revisión,
prueba o monitoreo.

## 7. Especificación de la iteración

**Entrada:** objetivo priorizado y arquitectura vigente.

**Actividades:**

- dividir el trabajo en cambios pequeños;
- definir contratos de entrada y salida;
- identificar archivos, datos y consumidores afectados;
- diseñar pruebas antes de implementar;
- incluir layout, tacto, teclado, tecnología asistiva, red e interrupciones cuando exista canal móvil;
- acordar plan de reversión.

**Entregables:** plan de iteración, casos de prueba y evaluación de riesgo.

**Criterio de salida:** la iteración está lista para construirse sin decisiones
estructurales ocultas.

## 8. Implementación asistida

**Entrada:** especificación lista.

**Actividades:**

- inspeccionar antes de editar;
- preservar cambios ajenos;
- implementar en incrementos revisables;
- validar entradas y autorización en servidor;
- mantener migraciones explícitas;
- registrar decisiones y desviaciones.

**Entregables:** código, migraciones, pruebas y documentación asociada.

**Criterio de salida:** el cambio cumple la especificación y puede revisarse sin
depender de conocimiento tácito.

## 9. Auditoría técnica

**Entrada:** incremento implementado.

**Actividades:**

- revisar seguridad, privacidad y autorización;
- buscar deuda técnica y código muerto;
- verificar manejo de errores, logs y secretos;
- comprobar compatibilidad y riesgos de regresión;
- clasificar hallazgos por severidad y evidencia.

**Entregables:** informe de hallazgos y plan de remediación.

**Criterio de salida:** no quedan riesgos críticos sin corregir o aceptar de
forma explícita.

## 10. Pruebas y validación

**Entrada:** incremento auditado.

**Actividades:**

- ejecutar pruebas unitarias, integración y flujos críticos;
- probar permisos positivos y negativos;
- validar tareas móviles críticas en los viewports, dispositivos y redes acordados;
- comprobar interacción táctil, teclado, reflujo, formularios y presupuestos de rendimiento;
- validar migración y reversión;
- ejecutar análisis estático, dependencias y secretos;
- obtener aceptación funcional.

**Entregables:** resultados reproducibles, condiciones de medición y evidencia de aceptación.

**Criterio de salida:** todos los controles acordados pasan o sus excepciones
están documentadas y aceptadas.

## 11. Documentación y preparación

**Entrada:** cambio validado.

**Actividades:**

- actualizar operación, arquitectura y uso;
- listar variables y migraciones;
- preparar pasos de despliegue, verificación y rollback;
- comprobar que el artefacto no contiene secretos.

**Entregables:** documentación actualizada y artefacto verificable.

**Criterio de salida:** otra persona puede desplegar y verificar el cambio sin
información privada del autor.

## 12. Despliegue y verificación

**Entrada:** artefacto aprobado.

**Actividades:**

- respaldar cuando exista riesgo sobre datos;
- aplicar migraciones controladas;
- desplegar el artefacto exacto;
- verificar salud y flujos críticos;
- observar logs sin exponer secretos;
- revertir si se supera el umbral acordado.

**Entregables:** versión desplegada, evidencia de salud e incidencias.

**Criterio de salida:** el servicio funciona, los datos permanecen íntegros y
existe trazabilidad de la versión.

## 13. Retroalimentación y evolución

**Entrada:** comportamiento real y comentarios.

**Actividades:**

- comparar métricas con objetivos;
- registrar incidentes y aprendizajes;
- revisar supuestos;
- priorizar deuda y mejoras;
- iniciar una nueva iteración en la etapa necesaria.

**Entregables:** retrospectiva, métricas y backlog actualizado.

**Criterio de salida:** el aprendizaje se convierte en una decisión, una acción
o un supuesto descartado.

## Protocolos transversales de ejecución

Estas reglas se aplican a las etapas pertinentes según el alcance y el riesgo:

- Para cambios de comportamiento, aplica el [desarrollo guiado por pruebas](patterns/test-driven-development.md): especifica el comportamiento, escribe la prueba, confirma el fallo esperado cuando sea práctico, implementa el mínimo y ejecuta la regresión.
- Aplica [simplicidad y cambio mínimo](principles/simplicity-and-minimal-change.md): evita abstracciones, dependencias y limpieza no solicitada; elimina complejidad antes de añadirla.
- Modela [invariantes de dominio](playbook/domain-invariants.md) y revisa [idempotencia y concurrencia](playbook/reliability/idempotency.md) cuando existan estados, reintentos o efectos materiales.
- Si dos correcciones fallan bajo la misma hipótesis, aplica el [cuestionamiento de premisas](patterns/premise-challenge.md) antes de producir otro parche.
- Valida comportamiento observable, no detalles internos, salvo que un detalle sea parte explícita del contrato.
- Conserva contexto y evidencia mediante la [ingeniería de contexto](playbook/context-engineering.md).

## Definition of Ready

Una iteración está lista cuando:

- tiene objetivo, alcance y responsable;
- declara riesgos y datos afectados;
- identifica consumidores y compatibilidad;
- posee criterios de aceptación y pruebas previstas;
- no oculta una decisión arquitectónica pendiente.

## Definition of Done

Una iteración está terminada cuando:

- cumple sus criterios de aceptación;
- supera pruebas y controles de seguridad;
- registra migraciones y decisiones;
- actualiza la documentación pertinente;
- puede desplegarse y revertirse;
- fue verificada en el entorno objetivo;
- deja evidencia y aprendizaje para el siguiente ciclo.
