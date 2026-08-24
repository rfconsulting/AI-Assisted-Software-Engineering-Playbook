# Agent Permissions

Un agente opera como una identidad no humana con resultados probabilísticos. Su capacidad de razonar no justifica privilegios amplios; exige límites más explícitos, validación independiente y recuperación segura.

## Contrato de autoridad

Antes de habilitar un agente se documenta:

- responsabilidad de dominio;
- datos que puede recibir y su clasificación;
- herramientas disponibles y parámetros permitidos;
- recursos, entornos y acciones autorizados;
- límites de tiempo, costo y cantidad de operaciones;
- acciones prohibidas;
- formato y evidencia exigidos en la salida;
- validación previa a cada efecto material;
- condiciones de escalamiento humano;
- revocación, degradación y respuesta a incidentes.

Cuando existe una interfaz móvil, el contrato también define priorización y longitud de respuestas, estados de carga y cancelación, confirmaciones, pérdida de conexión, recuperación y alternativa segura ante indisponibilidad. Consulta [Mobile-First Engineering](../mobile-first.md).

## Niveles de capacidad

| Nivel | Capacidad | Control mínimo |
| --- | --- | --- |
| Observar | consultar contexto autorizado | filtrado de datos y auditoría |
| Proponer | producir análisis o plan | salida estructurada y revisión |
| Preparar | crear un cambio aún no efectivo | entorno aislado, diff y pruebas |
| Ejecutar reversible | aplicar una acción acotada | autorización, límites y rollback |
| Ejecutar sensible | producir efectos materiales | step-up, aprobación humana y monitoreo |

La progresión no es automática. Cada nivel se concede por necesidad demostrada y puede variar por herramienta o recurso.

## Controles obligatorios

- allowlist de herramientas y validación estricta de argumentos;
- autorización en la herramienta o servidor, no solo en el prompt;
- separación entre el agente que propone y quien aprueba cuando el riesgo lo exige;
- límites de iteraciones, costo, tiempo y concurrencia;
- protección contra instrucciones no confiables incluidas en datos o herramientas;
- registro de modelo, instrucciones, entradas relevantes, llamadas, resultados y aprobaciones;
- confirmación del estado actual antes de ejecutar acciones;
- idempotencia, rollback o compensación para efectos reversibles;
- parada segura y escalamiento ante ambigüedad, conflicto o falta de evidencia.

## Condiciones bloqueantes

Un agente no debe operar si:

- necesita acceso indiscriminado al sistema o a datos no relacionados;
- su autorización depende exclusivamente de instrucciones en lenguaje natural;
- puede aprobar su propia salida o aceptar el riesgo que genera;
- no existe forma de detectar, atribuir y detener sus acciones;
- el daño potencial excede la capacidad de reversión o respuesta;
- un algoritmo o una automatización determinista resuelven la responsabilidad con mayor confiabilidad.

Consulta [Algoritmos, automatizaciones y agentes](../responsibility-allocation.md) para justificar la selección del mecanismo.
