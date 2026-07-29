> La IA no reemplaza la ingeniería de software. Amplifica la capacidad del
> ingeniero cuando existe un proceso disciplinado que define arquitectura,
> restricciones, criterios de calidad y validación.

# La IA no reemplaza la ingeniería de software

La IA amplifica la capacidad del arquitecto, ingeniero o desarrollador cuando
existe un proceso disciplinado que define el problema, la arquitectura, las
restricciones, los criterios de calidad y los mecanismos de validación.

Durante los últimos años, trabajando en proyectos de desarrollo orientados al
ámbito empresarial, descubrí que el mayor valor de la IA no está en generar
código más rápido, sino en apoyar el proceso de análisis, diseño y construcción
de soluciones.

La experiencia práctica me llevó a una conclusión sencilla: la calidad del
software depende mucho más del proceso de ingeniería que de la herramienta
utilizada para implementarlo.

En cada proyecto, el punto de partida no es la tecnología, el lenguaje de
programación ni la IA. El punto de partida es comprender el problema que afecta
a la organización, cómo impacta sus procesos y qué objetivos debe cumplir una
solución para aportar valor.

Una vez definido el problema, la IA puede participar como herramienta de apoyo
para:

- investigar antecedentes y soluciones similares;
- analizar enfoques de implementación;
- comparar alternativas arquitectónicas;
- identificar riesgos técnicos;
- proponer estrategias de desarrollo;
- colaborar en componentes específicos;
- revisar código y documentación;
- apoyar la generación de pruebas y casos de validación.

Ninguna de estas actividades reemplaza el criterio profesional. Las decisiones
sobre arquitectura, seguridad, mantenibilidad, rendimiento, calidad y
alineación con el negocio continúan siendo responsabilidad de quien diseña la
solución.

Por esta razón, este repositorio no pretende enseñar a «programar con IA». Su
propósito es documentar un proceso de ingeniería de software donde la IA ocupa
un lugar definido dentro de una metodología más amplia, orientada a construir
sistemas mantenibles, seguros y preparados para evolucionar.

## La metodología

La metodología propone un flujo iterativo. Cada etapa aporta evidencia a la
siguiente y la retroalimentación puede devolver el trabajo a objetivos,
arquitectura, restricciones o análisis del dominio.

```mermaid
flowchart TD
    A[Problema de negocio] --> B[Análisis del dominio]
    B --> C[Investigación y antecedentes]
    C --> D[Definición de objetivos]
    D --> E[Diseño de arquitectura]
    E --> F[Definición de restricciones]
    F --> G[Especificación funcional y técnica]
    G --> H[Implementación asistida por IA]
    H --> I[Auditoría técnica]
    I --> J[Pruebas y validación]
    J --> K[Documentación]
    K --> L[Despliegue]
    L --> M[Retroalimentación]
    M --> N[Evolución incremental]
    N --> B
    M -. cambio de alcance .-> D
    M -. decisión estructural .-> E
```

La IA participa principalmente en investigación, análisis, implementación y
revisión. La definición del problema, las decisiones de arquitectura, la
aceptación de riesgos y la validación final permanecen bajo responsabilidad
humana.

## Principios fundamentales

- Comprender el problema antes de proponer una solución.
- Diseñar antes de implementar.
- Definir restricciones antes de generar código.
- Utilizar la IA para ampliar el análisis, no para reemplazar el razonamiento.
- Verificar afirmaciones y supuestos con evidencia.
- Auditar todo resultado generado.
- Mantener seguridad y privacidad desde el diseño.
- Documentar las decisiones de ingeniería.
- Desplegar con verificación y capacidad de recuperación.
- Evolucionar el software mediante iteraciones controladas.

## Del manifiesto a la práctica

La descripción operativa de cada etapa, sus entradas, entregables y criterios
de salida se encuentra en [METODOLOGIA.md](METODOLOGIA.md). Las plantillas de
trabajo están disponibles en [`plantillas/`](plantillas/).
