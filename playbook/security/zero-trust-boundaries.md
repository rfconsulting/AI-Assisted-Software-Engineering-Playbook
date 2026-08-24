# Zero Trust Boundaries

Zero Trust significa que la arquitectura no concede confianza implícita. Toda solicitud cruza un límite y debe verificarse según la identidad, el recurso, la acción y el contexto.

## Límites que deben hacerse explícitos

- navegador o aplicación cliente ↔ servidor;
- servicio ↔ servicio;
- proceso ↔ base de datos o cola;
- entorno ↔ entorno;
- usuario ↔ función privilegiada;
- agente ↔ herramienta, dato o acción;
- organización ↔ proveedor externo o modelo de IA.

Para cada cruce se documenta:

| Control | Pregunta |
| --- | --- |
| Identidad | ¿Quién o qué realiza la solicitud? |
| Autenticación | ¿Cómo se comprueba la identidad y su vigencia? |
| Autorización | ¿Puede realizar esta acción sobre este recurso? |
| Contexto | ¿El entorno, dispositivo, riesgo y momento son aceptables? |
| Integridad | ¿La solicitud y sus datos son auténticos y válidos? |
| Confidencialidad | ¿Qué datos pueden cruzar el límite? |
| Trazabilidad | ¿Qué evidencia queda sin revelar información sensible? |
| Fallo seguro | ¿Qué ocurre si la verificación no está disponible? |

## Reglas de diseño

1. El cliente puede solicitar una acción, pero el servidor vuelve a validar identidad, autorización, entradas y estado actual.
2. La autenticación no implica autorización; esta se evalúa por acción y recurso.
3. Los servicios verifican llamadas internas. Estar dentro de una red no constituye autorización.
4. Las decisiones sensibles no dependen solo de datos controlados por el cliente o producidos por un modelo.
5. Los permisos se revocan y expiran; no se asumen eternos.
6. Ante incertidumbre o fallo del control, se deniega o se degrada a una operación segura.

## Evidencia esperada

- diagrama de límites y flujos de datos;
- matriz de identidades, recursos y acciones;
- pruebas positivas y negativas de autorización;
- modelo de amenazas y escenarios de abuso;
- eventos de auditoría y procedimiento de revocación.

