# Security and Trust Boundaries

La seguridad forma parte del diseño y de cada transición del proceso. Esta sección aplica un enfoque Zero Trust: ninguna identidad, cliente, servicio, herramienta o agente recibe confianza implícita por su ubicación o por haber participado anteriormente en el flujo.

## Principios

- verificar explícitamente identidad, autorización, contexto e integridad;
- conceder el menor privilegio durante el menor tiempo posible;
- asumir que clientes, credenciales, dependencias y agentes pueden fallar o ser comprometidos;
- mantener secretos y decisiones de autorización en límites controlados por el servidor;
- separar propuesta, ejecución, validación y aceptación de riesgo;
- registrar acciones sensibles sin exponer secretos ni datos innecesarios;
- diseñar degradación, revocación y recuperación antes de operar.

## Contenido

- [Zero Trust boundaries](zero-trust-boundaries.md)
- [Secret management and server-side boundaries](secret-management.md)
- [Least privilege and step-up authorization](least-privilege.md)
- [Agent permissions](agent-permissions.md)

Estos controles deben reflejarse en la arquitectura, las especificaciones, las pruebas y los [quality gates](../../quality-gates/README.md).

