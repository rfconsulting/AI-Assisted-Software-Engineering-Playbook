# Métricas de calidad del código

Las métricas son evidencia, no un sustituto del criterio de ingeniería. Aplícalas al código nuevo o modificado, calibra su uso según la tecnología y el riesgo, y documenta las excepciones en lugar de ocultarlas en una puntuación global.

## Objetivos iniciales

| Indicador | Objetivo inicial |
| --- | --- |
| Pruebas requeridas | 100% exitosas |
| Cobertura de líneas del código nuevo | >= 80% cuando sea significativa |
| Cobertura de ramas del código nuevo | >= 80% cuando sea significativa |
| Puntuación de mutación | >= 80% para comportamientos críticos seleccionados |
| Puntuación de mutación en comportamiento de alta criticidad | >= 90% |
| Puntuación CRAP | Preferiblemente < 10; investigar excepciones |
| Duplicación estructural nueva | < 3% como señal de revisión |
| Vulnerabilidades críticas nuevas | 0 |
| Secretos expuestos | 0 |
| Violaciones de límites | 0 |

La puntuación CRAP puede calcularse como `C²(1-c)³ + C`, donde `C` es la complejidad ciclomática y `c` es la cobertura de pruebas entre 0 y 1. La cobertura por sí sola no demuestra que las aserciones detecten comportamientos incorrectos; las pruebas de mutación son útiles para rutas críticas seleccionadas.

No se impone una herramienta específica de ningún proveedor. El proyecto debe registrar la herramienta, el alcance, la versión, el resultado y cualquier excepción aceptada para que la evidencia sea reproducible.
