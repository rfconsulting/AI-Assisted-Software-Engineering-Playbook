# Playbook

El flujo separa responsabilidades sin convertirlas en fases rígidas. Los ciclos pueden solaparse y repetirse, pero cada uno responde una pregunta diferente.

## Capítulos

- [Algoritmos, automatizaciones y agentes](responsibility-allocation.md): cómo asignar cada responsabilidad al mecanismo más simple y confiable.
- [Security and Trust Boundaries](security/README.md): límites Zero Trust, secretos, menor privilegio y permisos de agentes.
- [Mobile-First Engineering](mobile-first.md): contexto móvil, restricciones, presupuestos y evidencia de experiencia.
- [App Shell Architecture](app-shell-architecture.md): shell persistente, workspace dinámico, enrutado y caché PWA opcional.

Prácticas transversales: [invariantes de dominio](domain-invariants.md), [confiabilidad](reliability/README.md) e [ingeniería de contexto](context-engineering.md).

## Engineering Cycle

**Pregunta:** ¿Estamos construyendo la solución correcta?

```text
Business Problem → Domain Understanding → Requirements → Architecture → Constraints → Specifications
```

Su resultado no es código. Es contexto verificable: el problema, los objetivos, el lenguaje del dominio, los requisitos, las decisiones arquitectónicas, los compromisos y los límites dentro de los cuales se puede implementar.

## Technical Cycle

**Pregunta:** ¿Estamos construyendo correctamente la solución?

```text
AI Collaboration → Implementation → Review → Testing → Corrections → Documentation
                                      ↑                 |
                                      └─────────────────┘
```

La IA puede colaborar en distintas actividades, pero sus resultados son propuestas. La implementación solo avanza cuando existe evidencia suficiente para superar las puertas de calidad acordadas.

## Operational Cycle

**Pregunta:** ¿La solución produce el resultado esperado en condiciones reales?

```text
Production → Observation → New iteration → Engineering Cycle
```

Producción no es el final. Telemetría, incidentes, retroalimentación y cambios del negocio alimentan una nueva comprensión del problema.

## Responsabilidad

En los tres ciclos, el equipo conserva la responsabilidad sobre:

- decisiones y compromisos;
- datos compartidos con herramientas;
- seguridad y cumplimiento;
- revisión y validación;
- consecuencias operativas;
- mantenimiento y evolución.
