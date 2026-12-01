# Cuestionamiento de premisas

## Activador

Deja de añadir parches cuando fallen dos intentos correctivos basados en el mismo supuesto no verificado, o cuando una corrección atienda un síntoma sin explicar el comportamiento observado.

## Protocolo

1. Registra el síntoma, el impacto, los cambios intentados y la evidencia de cada intento.
2. Declara la premisa compartida que guio los intentos.
3. Enumera premisas alternativas relacionadas con el dominio, los límites, el modelo de estados, la concurrencia, los datos o el entorno.
4. Reproduce el fallo con el caso útil más pequeño.
5. Selecciona el siguiente experimento que mejor distinga las alternativas.
6. Actualiza la especificación, el ADR o el modelo antes de implementar otra corrección.

El agente debe escalar la decisión en lugar de continuar parchando silenciosamente si la nueva premisa cambia el alcance, el riesgo, la propiedad de los datos o la autorización.
