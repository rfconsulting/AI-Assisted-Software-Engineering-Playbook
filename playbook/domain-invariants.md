# Invariantes de dominio

Los invariantes de dominio son condiciones que deben mantenerse verdaderas en toda transición válida. Pertenecen al modelo de dominio y a los límites de confianza, no solo a las comprobaciones de interfaz o a las instrucciones para agentes.

## Modela los estados inválidos fuera del diseño

Prefiere una representación de estados que haga difícil o imposible construir combinaciones contradictorias. Por ejemplo, indicadores independientes como `isDraft`, `isSent` e `isAuthorized` permiten combinaciones inválidas. Un estado discriminado con datos explícitos por estado comunica mejor las transiciones válidas:

```ts
type InvoiceStatus =
  | { kind: "draft" }
  | { kind: "pending"; submissionId: string }
  | { kind: "authorized"; cufe: string }
  | { kind: "rejected"; reason: string };
```

Esto ayuda al diseño, pero no sustituye la validación en tiempo de ejecución de las entradas externas.

## Registro requerido

Para cada agregado o flujo crítico, documenta:

- estados y transiciones válidos;
- invariantes que se mantienen antes y después de cada transición;
- responsable y fuente de verdad de cada campo;
- entradas rechazadas y comportamiento ante fallos;
- reglas de persistencia, concurrencia y reconciliación.

La puerta 2 debe rechazar un diseño que permita estados materialmente contradictorios sin una razón documentada y controles compensatorios.
