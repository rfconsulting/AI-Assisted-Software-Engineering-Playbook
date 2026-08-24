# Psicoeducándonos: estructura del caso de estudio

> **Estado:** borrador de recopilación. Este documento define la evidencia necesaria; no presenta todavía conclusiones ni resultados verificables del proyecto.

El objetivo es mostrar cómo el playbook evolucionó a partir de decisiones, hallazgos y correcciones de un proyecto real. No es una pieza promocional ni una reconstrucción idealizada.

Antes de publicar, deben anonimizarse personas, credenciales, datos educativos, información clínica o cualquier detalle contractual y técnico no autorizado.

## 1. Problem

- problema de negocio y personas afectadas;
- contexto organizacional;
- resultado esperado y métricas;
- evidencia contemporánea disponible.

**Pendiente de evidencia:** completar con fuentes autorizadas del proyecto.

## 2. Initial assumptions

- supuestos originales sobre usuarios, dominio y operación;
- restricciones conocidas al inicio;
- incertidumbres que no se hicieron explícitas;
- supuestos confirmados y descartados posteriormente.

**Pendiente de evidencia:** decisiones o documentos fechados para evitar sesgo retrospectivo.

## 3. Architecture

- límites del sistema y fuentes de verdad;
- componentes e integraciones;
- asignación entre algoritmos, automatizaciones y agentes;
- alternativas consideradas y compromisos aceptados.

**Pendiente de evidencia:** diagramas y ADR publicables.

## 4. Constraints

- privacidad y clasificación de datos;
- autenticación, autorización y límites de confianza;
- disponibilidad, costo y rendimiento;
- acciones prohibidas a usuarios, servicios y agentes;
- obligaciones legales o contractuales aplicables.

**Pendiente de evidencia:** controles y modelo de amenazas anonimizados.

## 5. Specifications

- requisitos y criterios de aceptación;
- contratos entre componentes;
- estrategia de pruebas;
- plan de despliegue y reversión.

**Pendiente de evidencia:** una iteración representativa con trazabilidad completa.

## 6. AI-assisted iterations

Para cada iteración seleccionada:

| Campo | Contenido esperado |
| --- | --- |
| Objetivo | cambio verificable buscado |
| Contexto entregado | información autorizada utilizada |
| Papel de la IA | investigación, propuesta, implementación o revisión |
| Límites | datos, herramientas y acciones prohibidas |
| Resultado | artefacto producido |
| Validación humana | revisión y decisión responsable |
| Evidencia automática | pruebas, análisis y métricas |
| Correcciones | fallos encontrados y cambios realizados |

**Pendiente de evidencia:** seleccionar iteraciones que incluyan éxito, error y corrección.

## 7. Security findings

Documentar cada hallazgo sin publicar instrucciones de explotación ni detalles sensibles:

```text
Contexto:
Riesgo:
Evidencia:
Causa sistémica:
Control ausente o insuficiente:
Corrección:
Prueba de la corrección:
Principio incorporado al playbook:
```

**Pendiente de evidencia:** informes de auditoría autorizados y anonimizados.

## 8. Corrections

- cambios de arquitectura y código;
- controles agregados;
- deuda aceptada y justificación;
- regresiones o efectos secundarios;
- actualización de documentación y proceso.

**Pendiente de evidencia:** vincular cada corrección con un hallazgo verificable.

## 9. Production

- estrategia de despliegue;
- verificación inicial;
- observabilidad y alertas;
- incidentes y respuesta;
- resultado frente a los criterios de aceptación.

**Pendiente de evidencia:** métricas agregadas y autorizadas.

## 10. Observed problems and new iterations

- diferencias entre supuestos y comportamiento real;
- retroalimentación de usuarios y operación;
- decisiones de mantener, revertir o rediseñar;
- nuevas iteraciones iniciadas por evidencia de producción.

**Pendiente de evidencia:** línea temporal con decisiones y resultados.

## 11. Lessons learned

Cada aprendizaje debe distinguir:

- **observación:** qué ocurrió y qué evidencia lo demuestra;
- **interpretación:** por qué se considera relevante;
- **cambio:** qué práctica, patrón, gate o plantilla produjo;
- **límite:** en qué contextos podría no aplicar.

No deben formularse aprendizajes hasta completar las secciones que los respaldan.

## Criterios para publicar el caso

- existe autorización para divulgar el contenido;
- los datos sensibles fueron eliminados o anonimizados;
- hechos, inferencias y opiniones están diferenciados;
- al menos una decisión puede rastrearse desde el problema hasta producción;
- se incluyen errores y alternativas descartadas, no solo aciertos;
- las métricas tienen definición, periodo y fuente;
- una persona conocedora del proyecto revisó la fidelidad del relato.

