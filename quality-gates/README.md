# Quality Gates

La puerta 4 se interpreta como **Calidad de Ingeniería y Seguridad Preparadas**: además de seguridad, comprueba calidad técnica, pruebas de comportamiento, invariantes, idempotencia y métricas proporcionales cuando el riesgo lo justifica. El detalle operativo está en las [métricas de calidad del código](code-quality-metrics.md).

Una puerta de calidad es una decisión explícita basada en evidencia para permitir o impedir que un cambio avance. No es una ceremonia, una lista completada de memoria ni una aprobación automática.

Las seis puertas agrupan las trece etapas de la [metodología operativa](../METODOLOGIA.md). Un equipo puede añadir controles según su contexto, pero no debe eliminar un gate sin asignar sus riesgos a otro mecanismo verificable.

## Reglas de aplicación

- La evidencia debe ser accesible, reproducible y estar vinculada con el cambio evaluado.
- Un control automatizado aporta evidencia; no acepta riesgo ni sustituye la aprobación responsable.
- Las condiciones bloqueantes detienen el avance hasta corregirse o tramitar una excepción.
- Quien produjo un resultado no debe ser su único mecanismo de validación.
- La profundidad del gate debe ser proporcional al impacto, la reversibilidad, los datos y los privilegios involucrados.
- Las salidas de IA se consideran propuestas hasta ser validadas por controles independientes.

## Resumen y correspondencia

| Gate | Etapas | Decisión |
| --- | --- | --- |
| 1 — Problem Ready | 1–4 | ¿Existe un problema entendido, delimitado y medible? |
| 2 — Architecture Ready | 5–6 | ¿La solución y sus controles son defendibles? |
| 3 — Implementation Ready | 7 | ¿El incremento puede construirse sin decisiones ocultas? |
| 4 — Security Ready | 8–10 | ¿El cambio satisface los controles funcionales y de seguridad? |
| 5 — Release Ready | 11–12 | ¿Puede desplegarse, observarse y revertirse con seguridad? |
| 6 — Production Verified | 12–13 | ¿Funciona en condiciones reales y genera aprendizaje? |

## Gate 1 — Problem Ready

**Evidencia requerida**

- problema, actores afectados y consecuencias de no actuar;
- dominio, términos críticos, reglas e incertidumbres conocidas;
- dispositivos, canales, red, contexto físico y necesidades de accesibilidad;
- objetivo medible, alcance, fuera de alcance y criterios de aceptación;
- responsable de negocio y fuentes utilizadas.

**Controles automatizados**

- validación de campos obligatorios y enlaces en los artefactos;
- comprobación de trazabilidad entre objetivo y criterios de aceptación, cuando exista soporte;
- detección de datos sensibles incluidos accidentalmente en documentos.

**Aprobación humana**

- el responsable de negocio confirma problema, valor y alcance;
- el responsable técnico confirma que existe contexto suficiente para diseñar.

**Condiciones bloqueantes**

- no existe responsable del resultado;
- el objetivo no puede observarse o medirse;
- términos o reglas críticas siguen siendo ambiguos;
- los criterios de aceptación contradicen el alcance.

**Excepciones**

- una exploración puede avanzar con hipótesis explícitas, tiempo limitado y sin efectos sobre producción;
- la excepción debe indicar qué evidencia falta y la condición de revisión.

## Gate 2 — Architecture Ready

**Evidencia requerida**

- alternativas consideradas, decisión, compromisos y consecuencias;
- límites de componentes, flujos de datos y fuentes de verdad;
- modelo de amenazas, clasificación de datos y restricciones regulatorias;
- matriz de acceso, gestión de secretos y acciones prohibidas;
- decisión sobre algoritmos, automatizaciones y agentes;
- estrategia de fallo, degradación, migración y reversión;
- estrategia mobile-first y presupuestos verificables cuando el canal aplique.

**Controles automatizados**

- validación de ADR y artefactos requeridos;
- análisis de arquitectura o políticas como código cuando estén disponibles;
- comprobaciones de configuración, dependencias y exposición de secretos.

**Aprobación humana**

- el responsable técnico acepta los compromisos y riesgos residuales;
- seguridad o cumplimiento aprueban cuando la clasificación de riesgo lo exige.

**Condiciones bloqueantes**

- decisiones de alto impacto carecen de responsable o justificación;
- secretos pueden llegar al cliente, repositorio, logs o contexto de un modelo;
- un componente o agente dispone de privilegios sin necesidad demostrada;
- no existe forma segura de fallo o recuperación para un riesgo material.

**Excepciones**

- deben registrar riesgo, alcance, propietario, controles compensatorios y vencimiento;
- no se aceptan excepciones permanentes por omisión ni aceptadas por una IA.

## Gate 3 — Implementation Ready

**Evidencia requerida**

- incremento pequeño con contratos de entrada y salida;
- archivos, sistemas, datos y consumidores afectados;
- casos de prueba, criterios de aceptación y escenarios negativos;
- viewport, interacción, accesibilidad, red y rendimiento que deben probarse;
- permisos de herramientas, datos autorizados y límites para colaboración con IA;
- plan de despliegue y reversión proporcional al riesgo.

**Controles automatizados**

- validación de formato y completitud del plan de iteración;
- comprobación de referencias a requisitos, ADR y controles aplicables;
- verificación previa del entorno y de ausencia de secretos.

**Aprobación humana**

- el equipo confirma que no quedan decisiones estructurales ocultas;
- el responsable técnico aprueba cambios de alto riesgo o amplio impacto.

**Condiciones bloqueantes**

- no existe un resultado verificable;
- el cambio mezcla responsabilidades no relacionadas o no puede revisarse;
- faltan pruebas para permisos, migraciones o flujos críticos;
- se propone compartir información no autorizada con una herramienta externa.

**Excepciones**

- incidentes urgentes pueden usar un proceso abreviado con alcance mínimo, doble revisión cuando sea posible y revisión posterior obligatoria.

## Gate 4 — Security Ready

**Evidencia requerida**

- revisión independiente y desviaciones respecto a la especificación;
- pruebas funcionales, negativas y de autorización reproducibles;
- análisis de código, dependencias, configuración y secretos;
- validación de entradas y autorización en el límite servidor;
- hallazgos, correcciones y riesgos residuales aceptados;
- evaluación de salidas, permisos y escalamiento si participa un agente;
- evidencia [Mobile Experience Ready](../checklists/mobile-experience-ready.md) cuando aplique.

**Controles automatizados**

- pruebas unitarias, integración y flujos críticos;
- análisis estático, composición de dependencias y escaneo de secretos;
- pruebas de permisos positivos y negativos;
- validación de migración y rollback;
- evaluaciones deterministas y métricas acordadas para componentes de IA.

**Aprobación humana**

- un revisor independiente confirma la evidencia;
- el responsable técnico acepta riesgos residuales;
- seguridad aprueba hallazgos que exceden el umbral acordado.

**Condiciones bloqueantes**

- hallazgos críticos o altos sin corregir ni aceptar formalmente;
- pruebas obligatorias fallidas o no reproducibles;
- secretos expuestos o controles únicamente en el cliente;
- un agente puede ejecutar acciones sensibles sin permiso explícito, validación o escalamiento;
- la implementación no corresponde con la especificación aprobada;
- una tarea móvil crítica falla, excede presupuestos o depende de una interacción inaccesible.

**Excepciones**

- deben tener evidencia, propietario, alcance, controles compensatorios, vencimiento y plan de remediación;
- no debe aprobar la excepción quien introdujo el riesgo como único revisor.

## Gate 5 — Release Ready

**Evidencia requerida**

- artefacto identificable e inmutable;
- documentación operativa, variables y migraciones actualizadas;
- pasos de despliegue, smoke tests, rollback y responsables;
- observabilidad, alertas y umbrales de reversión;
- métricas de experiencia móvil y segmentación por canal cuando aplique;
- respaldo o recuperación comprobados cuando existe riesgo sobre datos;
- comunicación y respuesta a incidentes según impacto.

**Controles automatizados**

- construcción reproducible y verificación de integridad del artefacto;
- pruebas del paquete y configuración del entorno;
- escaneo final de secretos y dependencias;
- ensayo de migración, rollback y verificaciones de salud cuando sea viable.

**Aprobación humana**

- el responsable de release confirma preparación operativa;
- negocio autoriza la liberación cuando afecta compromisos o usuarios;
- el responsable técnico autoriza cambios irreversibles o de alto riesgo.

**Condiciones bloqueantes**

- no se puede identificar exactamente qué se desplegará;
- falta rollback o una estrategia de recuperación aceptada;
- no existen señales para detectar una degradación crítica;
- el despliegue depende de secretos o conocimiento privado del autor.

**Excepciones**

- un cambio irreversible requiere aceptación explícita, respaldo verificado, ensayo y recuperación alternativa; no basta declarar que rollback no aplica.

## Gate 6 — Production Verified

**Evidencia requerida**

- versión desplegada, hora, entorno y responsable;
- salud técnica, flujos críticos e integridad de datos verificados;
- métricas comparadas con objetivos y línea base;
- incidentes, desviaciones, retroalimentación y supuestos revisados;
- decisión de mantener, revertir, corregir o iniciar otra iteración.

**Controles automatizados**

- smoke tests y checks de salud posteriores al despliegue;
- monitoreo de errores, rendimiento, seguridad y métricas de negocio;
- alertas por umbrales y trazabilidad entre versión y telemetría.

**Aprobación humana**

- operación confirma estabilidad inicial;
- negocio valida el resultado observable;
- el responsable técnico decide el cierre o las acciones posteriores.

**Condiciones bloqueantes**

- no existe telemetría suficiente para verificar el cambio;
- los flujos críticos o la integridad de datos fallan;
- se superan umbrales de error, seguridad o rendimiento;
- no se asigna responsable a incidentes o desviaciones relevantes.

**Excepciones**

- si una métrica necesita tiempo para madurar, se define una ventana de observación, un responsable y criterios provisionales de seguridad y estabilidad.

## Registro mínimo de decisión

Cada ejecución de un gate debe conservar:

```text
Gate:
Cambio o versión:
Nivel de riesgo:
Evidencia:
Controles automatizados:
Aprobadores:
Condiciones bloqueantes encontradas:
Excepciones y vencimiento:
Decisión:
Fecha:
```
