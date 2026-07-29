# AI-Assisted Software Engineering Playbook
> Prácticas de ingeniería donde la IA amplifica el trabajo del ingeniero sin reemplazar el criterio técnico.

Playbook práctico para integrar inteligencia artificial en un proceso
disciplinado de ingeniería de software sin delegar el criterio técnico, la
seguridad ni la responsabilidad profesional.

## Propósito

Este repositorio convierte una metodología de desarrollo asistido por IA en un
sistema de trabajo verificable. Su objetivo no es maximizar la cantidad de
código generado, sino mejorar la comprensión del problema, la calidad de las
decisiones, la trazabilidad y la capacidad de entregar cambios seguros.

## Ruta de lectura

1. [Introducción y principios](INTRODUCCION.md)
2. [Metodología operativa](METODOLOGIA.md)
3. [Plantillas reutilizables](plantillas/)
4. [Guía para contribuir](CONTRIBUTING.md)

## Ciclo resumido

```mermaid
flowchart LR
    A[Descubrir] --> B[Definir]
    B --> C[Diseñar]
    C --> D[Construir]
    D --> E[Verificar]
    E --> F[Desplegar]
    F --> G[Aprender]
    G --> A
```

Cada ciclo debe producir:

- una necesidad y un alcance explícitos;
- decisiones técnicas trazables;
- restricciones y riesgos conocidos;
- cambios pequeños y revisables;
- pruebas proporcionales al riesgo;
- documentación actualizada;
- evidencia de funcionamiento;
- retroalimentación para la siguiente iteración.

## Cómo usar este playbook

1. Completa el [brief del proyecto](plantillas/BRIEF_PROYECTO.md).
2. Registra decisiones estructurales mediante
   [ADR](plantillas/ADR.md).
3. Planifica una entrega pequeña con el
   [plan de iteración](plantillas/PLAN_ITERACION.md).
4. Implementa manteniendo separados contexto, decisión y ejecución.
5. Ejecuta la [auditoría técnica](plantillas/AUDITORIA_TECNICA.md).
6. Valida el cambio y usa el
   [checklist de despliegue](plantillas/CHECKLIST_DESPLIEGUE.md).
7. Registra resultados y alimenta la siguiente iteración.

## Estado

El repositorio se encuentra en desarrollo incremental. La primera versión
define el flujo base, los controles mínimos y plantillas independientes del
lenguaje, proveedor o herramienta de IA.

## Alcance y límites

El playbook:

- es compatible con desarrollo tradicional o asistido por IA;
- prioriza evidencia sobre confianza en la salida del modelo;
- no sustituye revisión profesional especializada;
- no autoriza a compartir secretos, datos personales o propiedad intelectual
  con herramientas externas;
- no prescribe un stack tecnológico único.

La licencia del repositorio está pendiente de una decisión explícita de su
propietario.
