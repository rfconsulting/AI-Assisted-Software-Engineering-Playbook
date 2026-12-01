# Principles

Los principios son reglas de decisión. Deben ayudar cuando una práctica concreta no alcanza para resolver una situación.

## Engineering governs the process

La herramienta puede proponer; el equipo decide. Toda decisión relevante debe tener una persona o rol responsable, contexto suficiente y una forma de validación.

## Context before generation

Generar una solución antes de entender el problema produce precisión aparente. El dominio, los requisitos y las restricciones deben preceder a la implementación.

## Evidence over confidence

Una respuesta convincente no es evidencia. Las afirmaciones sobre corrección, rendimiento, seguridad o cumplimiento deben respaldarse mediante revisión, pruebas, mediciones o fuentes verificables.

## Explicit trade-offs

No existe una arquitectura universalmente correcta. Las decisiones deben documentar qué se optimiza, qué se sacrifica y bajo qué condiciones deberían revisarse.

## Independent validation

Quien produce un resultado —persona o IA— no debe ser el único mecanismo que lo valida. La profundidad de la revisión debe ser proporcional al riesgo.

## Sustainable evolution

La velocidad inicial no compensa un sistema difícil de operar o cambiar. Mantenibilidad, observabilidad, documentación y reversibilidad forman parte de la calidad.

## Simplest reliable mechanism

Cada responsabilidad debe implementarse con el mecanismo más simple y confiable que satisfaga el requisito: algoritmos para reglas deterministas, automatizaciones para coordinar procesos y agentes para tareas delimitadas que requieren interpretación o razonamiento.

La arquitectura decide dónde aporta valor la IA y mantiene explícitos sus límites. Consulta [Algoritmos, automatizaciones y agentes](../playbook/responsibility-allocation.md).

## Simplicidad y cambio mínimo

El cambio debe ser el más pequeño que resuelva el comportamiento aprobado. Aplica [simplicidad y cambio mínimo](simplicity-and-minimal-change.md) para evitar abstracciones especulativas, duplicación de conocimiento y complejidad innecesaria.

## Probar antes de implementar

Cuando el comportamiento sea verificable, la prueba debe preceder a la implementación y demostrar el fallo esperado. Consulta el patrón de [desarrollo guiado por pruebas](../patterns/test-driven-development.md).

## Domain responsibility over technical capability

Un agente representa una responsabilidad del dominio, no una tecnología. Sus límites, permisos y criterios de éxito deben derivarse del proceso que sirve y no de las herramientas que puede utilizar.

## Mobile-first when context requires it

Cuando el contexto incluya dispositivos móviles, la experiencia debe diseñarse primero para las restricciones de pantalla, interacción, red, rendimiento y accesibilidad, y ampliarse progresivamente hacia entornos con mayores capacidades.

Mobile-first es una restricción de ingeniería basada en evidencia de uso, no una preferencia estética ni una técnica aislada de CSS. Consulta [Mobile-First Engineering](../playbook/mobile-first.md).

## App shell for persistent application interfaces

Cuando una aplicación comparte navegación y marco visual entre múltiples vistas, se prefiere separar el shell persistente del contenido dinámico. HTML y CSS sostienen la estructura; JavaScript coordina rutas y renderizado; un service worker se incorpora solo si existen requisitos PWA explícitos.

App Shell Architecture es un patrón arquitectónico global, no un sinónimo de pestañas, SPA ni una técnica aislada de frontend. Su adopción debe justificar rendimiento, accesibilidad, estado, caché y complejidad operativa. Consulta [App Shell Architecture](../playbook/app-shell-architecture.md).
