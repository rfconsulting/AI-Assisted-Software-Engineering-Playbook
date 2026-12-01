# Simplicidad y cambio mínimo

## Principio

Elige el cambio confiable más pequeño que satisfaga el comportamiento aprobado. La simplicidad no consiste en escribir el código más corto a cualquier precio, sino en reducir la complejidad innecesaria sin perder corrección, seguridad, operabilidad ni capacidad futura de cambio.

## Reglas operativas

- **DRY:** elimina conocimiento duplicado, no solo texto visualmente parecido.
- **KISS:** prefiere un mecanismo directo cuando satisfaga el requisito.
- **YAGNI:** no implementes capacidades ni abstracciones especulativas.
- **Cambio mínimo:** mantén la diferencia dentro del alcance aprobado y evita limpiezas no relacionadas.
- **Fuente única de verdad:** define cada regla de dominio en una ubicación autorizada.
- **Restar antes de sumar:** elimina código muerto, estado innecesario o complejidad accidental antes de introducir otra capa.

## Evidencia y excepciones

El agente debe poder explicar por qué es necesaria cada abstracción, dependencia, variable de estado o archivo nuevo. Si la simplicidad entra en conflicto con un requisito material de confiabilidad o seguridad, registra el compromiso en un ADR e identifica la condición que permitiría simplificarlo más adelante.
