# Idempotencia y concurrencia

Una operación es idempotente cuando repetir la misma solicitud no produce efectos adicionales no deseados. Trata los reintentos y las entregas duplicadas como condiciones normales, no como comportamientos excepcionales.

## Aplícala a operaciones materiales

Revisa el envío de facturas, el registro de pagos, los movimientos de inventario, los webhooks, las acciones de agentes y las migraciones para detectar ejecuciones duplicadas y resultados inciertos.

## Controles mínimos

- claves de idempotencia estables vinculadas a la operación de negocio;
- restricciones únicas de base de datos cuando la unicidad sea una regla de negocio;
- transacciones con límites explícitos;
- máquinas de estados que rechacen transiciones inválidas;
- reintentos acotados con espera progresiva y clasificación de errores reintentables;
- control de concurrencia adecuado al recurso;
- reconciliación para operaciones cuyo resultado externo sea incierto;
- telemetría que relacione reintentos, claves, resultados y acciones de operadores sin exponer secretos.

El control seleccionado debe justificarse por el dominio y el modo de fallo. Un indicador booleano de procesamiento por sí solo no demuestra idempotencia ni concurrencia segura.
