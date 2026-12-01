# AI-Assisted Software Engineering Playbook

> **Engineering-first practices for building reliable software with AI as a collaborator, not the decision maker.**
>
> Prácticas de ingeniería donde la IA amplifica el trabajo del ingeniero sin reemplazar el criterio técnico.

Este repositorio documenta un conjunto abierto de prácticas de ingeniería de software derivadas de la experiencia en proyectos empresariales reales. No propone reemplazar metodologías existentes como Scrum, XP, DevOps o enfoques como Clean Architecture. Su objetivo es mostrar cómo integrar herramientas de inteligencia artificial dentro de un proceso disciplinado de ingeniería.

El criterio humano continúa siendo el principal mecanismo para comprender problemas, tomar decisiones de diseño, evaluar compromisos, validar resultados y garantizar la calidad del software a largo plazo.

## Why this playbook exists

La generación de código es solo una parte del desarrollo de software. Antes de implementar, un equipo necesita comprender el problema, estudiar el dominio, establecer requisitos, diseñar una solución y hacer explícitas sus restricciones. Después debe revisar, probar, desplegar, observar y evolucionar lo construido.

La IA puede acelerar varias de estas actividades. Sin una dirección de ingeniería, también puede acelerar errores, deuda técnica y decisiones que nadie ha validado.

Este playbook pone la ingeniería en el centro y trata la IA como una capacidad de colaboración transversal, no como la autoridad del proceso.

## Ruta práctica

Si quieres aplicar el playbook en un proyecto:

1. Lee la [introducción y filosofía](INTRODUCCION.md).
2. Recorre la [metodología operativa](METODOLOGIA.md), con entradas, actividades, entregables y criterios de salida.
3. Usa [algoritmos, automatizaciones y agentes](playbook/responsibility-allocation.md) para asignar responsabilidades arquitectónicas.
4. Define [límites de seguridad y confianza](playbook/security/README.md).
5. Si el contexto lo requiere, establece las restricciones de [Mobile-First Engineering](playbook/mobile-first.md).
6. Para interfaces persistentes, evalúa la preferencia por [App Shell Architecture](playbook/app-shell-architecture.md).
7. Comienza con el [brief del proyecto](plantillas/BRIEF_PROYECTO.md).
8. Registra decisiones mediante [ADR](plantillas/ADR.md).
9. Prepara una entrega con el [plan de iteración](plantillas/PLAN_ITERACION.md).
10. Ejecuta la [auditoría técnica](plantillas/AUDITORIA_TECNICA.md) y el [checklist de despliegue](plantillas/CHECKLIST_DESPLIEGUE.md).

## Engineering First Manifesto

Software engineering is fundamentally a discipline of understanding problems, designing solutions, and validating outcomes.

Artificial intelligence does not replace these responsibilities. It extends the engineer's ability to explore alternatives, accelerate implementation, and improve review processes.

The engineer remains responsible for:

- understanding the business problem;
- defining requirements;
- making architectural decisions;
- establishing constraints;
- evaluating trade-offs;
- validating the implementation;
- ensuring security and long-term maintainability.

**AI contributes to the process. Engineering governs the process.**

## Core principles

1. Comprender el problema antes de proponer una solución.
2. Diseñar antes de implementar.
3. Hacer explícitos los requisitos y las restricciones.
4. Evaluar alternativas y compromisos, no solo respuestas.
5. Utilizar la IA para ampliar el análisis, no para reemplazarlo.
6. Tratar todo resultado generado como una propuesta que debe validarse.
7. Incorporar calidad, seguridad y mantenibilidad desde el diseño.
8. Documentar las decisiones que condicionan la evolución del sistema.
9. Observar el software en producción y evolucionarlo mediante iteraciones controladas.

Consulta el desarrollo de estos principios en [`principles/`](principles/README.md).

## The workflow

El proceso se organiza en tres ciclos conectados. La salida de producción genera evidencia para una nueva iteración de ingeniería.

```mermaid
flowchart TD
    subgraph EC["Engineering Cycle"]
        BP[Business Problem] --> DU[Domain Understanding]
        DU --> R[Requirements]
        R --> A[Architecture]
        A --> C[Constraints]
        C --> S[Specifications]
    end

    subgraph TC["Technical Cycle"]
        AI[AI Collaboration] --> I[Implementation]
        I --> RV[Review]
        RV --> T[Testing]
        T --> FX[Corrections]
        FX --> D[Documentation]
        FX -. new technical iteration .-> I
    end

    subgraph OC["Operational Cycle"]
        P[Production] --> O[Observation]
        O --> N[New iteration]
    end

    S --> AI
    D --> P
    N --> BP
```

La IA aparece una sola vez en el mapa para evitar colocarla en el centro del proceso. En la práctica puede colaborar en investigación, análisis, implementación y revisión. No es propietaria de ninguna etapa ni toma la decisión final.

La descripción completa del flujo se desarrolla en [`playbook/`](playbook/README.md).

## The role of AI

La IA puede:

- explorar antecedentes y alternativas;
- detectar preguntas, riesgos y supuestos omitidos;
- comparar opciones arquitectónicas;
- proponer implementaciones;
- generar casos de prueba;
- revisar código y documentación;
- resumir evidencia para facilitar una decisión.

La IA no debe:

- convertir requisitos ambiguos en decisiones silenciosas;
- aprobar su propio resultado;
- elegir compromisos técnicos sin contexto;
- declarar seguridad, corrección o cumplimiento sin evidencia;
- sustituir la responsabilidad de quien diseña, implementa o aprueba la solución.

## Ejecución de agentes

Cuando un agente implemente cambios, aplica el [Modo de Ingeniería RF](skills/rf-engineering/SKILL.md), conserva el contexto mínimo necesario mediante [ingeniería de contexto](playbook/context-engineering.md) y registra evidencia suficiente para la puerta correspondiente. La calidad técnica se evalúa con [métricas proporcionales](quality-gates/code-quality-metrics.md); no se impone una herramienta única.

## Quality gates

Cada transición importante debe estar respaldada por evidencia. Como mínimo, el playbook contempla puertas de calidad para:

- definición del problema;
- requisitos y criterios de aceptación;
- arquitectura y restricciones;
- preparación de la implementación;
- revisión, pruebas y seguridad;
- preparación para producción;
- observabilidad y aprendizaje posterior al despliegue.

Consulta [`quality-gates/`](quality-gates/README.md) para ver los criterios iniciales.

## Navegación

| Sección | Propósito |
| --- | --- |
| [`playbook/`](playbook/README.md) | Flujo completo y responsabilidades de cada ciclo |
| [Selección de mecanismos](playbook/responsibility-allocation.md) | Algoritmos, automatizaciones y agentes de IA |
| [Seguridad](playbook/security/README.md) | Zero Trust, secretos, menor privilegio y permisos de agentes |
| [Mobile-first](playbook/mobile-first.md) | Contexto, arquitectura, rendimiento, accesibilidad y resiliencia móvil |
| [App Shell Architecture](playbook/app-shell-architecture.md) | Shell persistente, contenido dinámico, enrutado y PWA opcional |
| [`principles/`](principles/README.md) | Principios que gobiernan las decisiones |
| [`patterns/`](patterns/README.md) | Prácticas repetibles que han demostrado utilidad |
| [`quality-gates/`](quality-gates/README.md) | Evidencia necesaria para avanzar con confianza |
| [`templates/`](templates/README.md) | Catálogo y diseño de formatos reutilizables |
| [`plantillas/`](plantillas/README.md) | Plantillas operativas disponibles en español |
| [`case-studies/`](case-studies/README.md) | Aplicaciones del playbook en escenarios reales |
| [`anti-patterns/`](anti-patterns/README.md) | Fallos recurrentes y señales de alerta |
| [`checklists/`](checklists/README.md) | Verificaciones breves para actividades críticas |
| [`references/`](references/README.md) | Fuentes y marcos relacionados |

## How to use this playbook

No es necesario adoptar todo el contenido. Un equipo puede:

1. identificar en qué ciclo se encuentra;
2. seleccionar las prácticas pertinentes;
3. adaptar las plantillas a su contexto;
4. acordar las puertas de calidad antes de trabajar;
5. conservar evidencia de las decisiones;
6. revisar lo aprendido después de llevar software a producción.

Este es un playbook abierto: puede estudiarse, adaptarse, cuestionarse y mejorarse. Su valor no depende de una herramienta, un modelo o un proveedor específico.

## Contribuir

Consulta la [guía de contribución](CONTRIBUTING.md). Antes de proponer un cambio, ejecuta `npm test` para validar encabezados, bloques de código y enlaces internos.

## Estado y alcance

El repositorio se encuentra en desarrollo incremental y no prescribe un lenguaje, proveedor o herramienta de IA. No sustituye una revisión profesional especializada ni autoriza compartir secretos, datos personales o propiedad intelectual con servicios externos.

La licencia está pendiente de una decisión explícita del propietario del repositorio.


> La IA puede acelerar la implementación, pero la calidad del software sigue dependiendo de la capacidad del ingeniero para comprender el problema, evaluar alternativas, tomar decisiones fundamentadas y validar los resultados. Este playbook documenta ese proceso de ingeniería.
