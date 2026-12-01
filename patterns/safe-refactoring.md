# Refactorización segura

La refactorización cambia la estructura sin modificar intencionalmente el comportamiento observable.

Antes de refactorizar, identifica el contrato de comportamiento y sus pruebas. Realiza un cambio estructural a la vez, ejecuta las pruebas focalizadas y después la regresión correspondiente. No combines un cambio de comportamiento con una refactorización amplia salvo que la especificación y la revisión autoricen explícitamente ambos.

La refactorización termina cuando la evidencia del comportamiento sigue siendo válida, existe una razón medible para mejorar la complejidad o duplicación y no se introdujo ninguna dependencia nueva ni violación de límites.
