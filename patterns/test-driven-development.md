# Desarrollo guiado por pruebas (TDD)

## Contexto

Usa este patrón cuando un cambio introduzca o modifique un comportamiento que pueda verificarse mediante una prueba ejecutable.

## Práctica

1. Traduce la especificación aprobada a un comportamiento concreto y un resultado esperado.
2. Escribe la prueba más pequeña que demuestre que el comportamiento está ausente o es incorrecto.
3. Ejecútala y confirma que el fallo se debe al comportamiento faltante esperado.
4. Implementa el cambio correcto más pequeño.
5. Ejecuta la prueba focalizada y después la regresión correspondiente.
6. Refactoriza solo cuando las pruebas estén en verde y conserva el comportamiento durante la refactorización.

El paso rojo puede sustituirse por una validación explícita y reproducible en sistemas heredados o requisitos no ejecutables. La excepción debe indicar por qué no es viable una prueba fallida y cómo se verificará el comportamiento en su lugar.

## Evidencia

Conserva vinculados al cambio la prueba, el resultado fallido esperado cuando aplique, el resultado exitoso y el comando de regresión. Una prueba generada después de implementar puede complementar la cobertura, pero no sustituye la evidencia de probar antes de implementar un comportamiento nuevo.
