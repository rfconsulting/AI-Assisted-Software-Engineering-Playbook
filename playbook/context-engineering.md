# Ingeniería de contexto

La ingeniería de contexto mantiene explícita la información que necesita un agente, con un tamaño manejable y disponible entre sesiones. Complementa los documentos de gobierno, pero no sustituye las decisiones humanas.

## Artefactos de proyecto sugeridos

Introduce únicamente los artefactos que reduzcan una ambigüedad real:

| Artefacto | Propósito |
| --- | --- |
| `AGENTS.md` | Reglas operativas, permisos, comandos de validación y límites de escalamiento. |
| `PROJECT_CONTEXT.md` | Alcance estable, restricciones, participantes y hechos actuales del sistema. |
| `DOMAIN_GLOSSARY.md` | Términos, sinónimos, invariantes y ambigüedades prohibidas. |
| `ARCHITECTURE.md` | Límites, dependencias, fuentes de verdad y ADR activos. |
| `CURRENT_ITERATION.md` | Resultado aprobado, alcance incluido/excluido, criterios de aceptación y riesgos. |
| `SESSION_LOG.md` | Evidencia, decisiones, comandos y preguntas pendientes. |
| `HANDOFF.md` | Estado necesario para que otra persona o agente continúe de forma segura. |

Evita copiar la misma regla en varios archivos. El contexto estable pertenece a artefactos estables; el trabajo temporal pertenece al registro de iteración o sesión. Nunca conserves secretos o datos privados solo para facilitar una entrega.
