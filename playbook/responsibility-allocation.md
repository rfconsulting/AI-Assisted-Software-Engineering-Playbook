# Algoritmos, automatizaciones y agentes

La arquitectura determina qué mecanismo debe asumir cada responsabilidad del sistema. La pregunta no es «¿dónde podemos usar IA?», sino «¿cuál es el mecanismo más simple y confiable que satisface este requisito?».

Algoritmos, automatizaciones y agentes no son tecnologías excluyentes. Son formas diferentes de asignar responsabilidad y pueden colaborar dentro de un mismo proceso.

## Definiciones

**Algoritmo:** determina cómo calcular o decidir un resultado mediante reglas explícitas y reproducibles.

**Automatización:** determina cuándo y en qué secuencia deben ejecutarse tareas, algoritmos, integraciones y controles.

**Agente de IA:** determina cómo abordar una responsabilidad que requiere interpretación o razonamiento dentro de un contexto, unos permisos y unos límites definidos.

**Arquitectura:** determina qué responsabilidad corresponde a cada mecanismo, cómo se comunican y cómo se valida el resultado del sistema completo.

```text
Arquitectura
    └── asigna responsabilidades
          ├── Algoritmos: ejecutan lógica determinista
          ├── Automatizaciones: coordinan procesos
          └── Agentes: interpretan y razonan dentro de límites
```

## 1. Algoritmos

Un algoritmo es apropiado cuando las reglas pueden expresarse de forma explícita y la misma entrada, bajo las mismas condiciones, debe producir la misma salida.

### Elementos

| Elemento | Pregunta que responde |
| --- | --- |
| Objetivo | ¿Qué cálculo o decisión debe realizar? |
| Entradas | ¿Qué datos recibe y bajo qué contrato? |
| Reglas | ¿Qué condiciones, fórmulas o reglas de negocio aplica? |
| Procesamiento | ¿Qué operaciones ejecuta y en qué orden? |
| Salida | ¿Qué resultado produce y en qué formato? |
| Validaciones | ¿Cómo comprueba entradas, invariantes y resultados? |
| Manejo de errores | ¿Qué ocurre ante datos o condiciones inválidas? |

### Ejemplos

- calcular impuestos, intereses o promedios;
- validar la estructura de un identificador;
- generar un XML a partir de un esquema;
- firmar criptográficamente un documento;
- aplicar una regla de elegibilidad explícita.

No debe delegarse a un modelo probabilístico aquello que puede resolverse de manera más confiable mediante reglas deterministas.

## 2. Automatizaciones

Una automatización coordina un proceso. Puede contener algoritmos, llamadas a servicios, intervención humana y agentes, pero conserva el control explícito del flujo y sus estados.

### Elementos

| Elemento | Pregunta que responde |
| --- | --- |
| Disparador | ¿Qué evento inicia el proceso? |
| Entradas | ¿Qué información necesita el flujo? |
| Workflow | ¿Qué pasos y transiciones lo componen? |
| Reglas de negocio | ¿Qué condiciones controlan las rutas? |
| Integraciones | ¿Qué APIs, servicios o almacenes utiliza? |
| Estados | ¿Cómo representa pendiente, en curso, completado o fallido? |
| Acciones | ¿Qué efectos puede producir? |
| Recuperación | ¿Cómo reintenta, compensa, revierte o escala un error? |
| Trazabilidad | ¿Qué eventos, decisiones y resultados registra? |
| Resultado | ¿Cómo determina que el proceso terminó correctamente? |

### Ejemplos

- validar, firmar, enviar y registrar una factura;
- emitir un certificado al completar un curso;
- generar una factura después de aprobar un pago;
- desplegar una versión y verificar su salud.

Una automatización puede invocar un agente en un paso concreto sin cederle el control del proceso completo.

## 3. Agentes de IA

Un agente de IA es responsable de una etapa específica de un proceso de negocio o de ingeniería que requiere análisis, interpretación o razonamiento. Su misión no es reemplazar la lógica del sistema, sino resolver una tarea delimitada para la cual las reglas deterministas resultan insuficientes.

### Elementos

| Elemento | Pregunta que responde |
| --- | --- |
| Objetivo | ¿Qué resultado es responsable de producir? |
| Contexto | ¿Qué información necesita y cuál es su vigencia? |
| Instrucciones | ¿Qué comportamiento y procedimiento debe seguir? |
| Restricciones | ¿Qué decisiones o acciones tiene prohibidas? |
| Modelo | ¿Qué capacidades de interpretación necesita? |
| Estado o memoria | ¿Qué debe conservar y durante cuánto tiempo? |
| Herramientas | ¿Qué funciones, datos o servicios puede consultar? |
| Permisos | ¿Qué recursos puede leer o modificar? |
| Planificación | ¿Puede elegir pasos o solo ejecutar un flujo acotado? |
| Salida | ¿Qué contrato estructurado debe cumplir? |
| Validación | ¿Qué reglas, pruebas o personas verifican el resultado? |
| Auditoría | ¿Cómo se registran entradas, acciones, evidencia y resultados? |
| Escalamiento humano | ¿Cuándo debe detenerse y solicitar intervención? |

### Cuándo aporta valor

- interpretar información ambigua o no estructurada;
- comparar alternativas con varios criterios;
- formular hipótesis y explicar su evidencia;
- clasificar casos que no pueden cubrirse con reglas suficientes;
- recomendar una acción sujeta a revisión;
- resumir grandes cantidades de información con trazabilidad.

### Responsabilidad de dominio

Un agente no representa una tecnología, sino una responsabilidad dentro del proceso. Nombres como «Agente SQL», «Agente Python» o «Agente Email» describen herramientas, no responsabilidades.

Los límites deberían expresar el lenguaje del dominio:

- Agente de Admisión;
- Agente de Diagnóstico Fiscal;
- Agente Tutor;
- Agente de Análisis Financiero;
- Agente Auditor.

Este criterio acerca el diseño a Domain-Driven Design: el agente se delimita por la capacidad de negocio que sirve, no por la tecnología que utiliza.

## Regla de selección

```mermaid
flowchart TD
    R[Responsabilidad del sistema] --> D{¿La tarea puede resolverse\ncon reglas explícitas y reproducibles?}
    D -- Sí --> AL[Algoritmo]
    D -- No --> O{¿La responsabilidad principal es\ncoordinar pasos y estados?}
    O -- Sí --> AU[Automatización]
    O -- No --> I{¿Requiere interpretar información,\nevaluar alternativas o razonar?}
    I -- Sí --> AG[Agente de IA delimitado]
    I -- No --> X[Reformular el problema\no aclarar los requisitos]
    AL --> V[Validación proporcional al riesgo]
    AU --> V
    AG --> V
```

La incertidumbre no convierte automáticamente una tarea en candidata para IA. Primero deben aclararse el objetivo, el contexto y los criterios de éxito. Cuando sea viable, debe preferirse el mecanismo con menor variabilidad, menor privilegio y validación más sencilla.

## Composición

Los tres mecanismos pueden participar en una misma automatización:

```text
Importar estados financieros                    [Automatización]
    ↓
Validar estructura                              [Algoritmo]
    ↓
Calcular indicadores                            [Algoritmo]
    ↓
Interpretar indicadores y formular hipótesis    [Agente]
    ↓
Verificar cifras                                [Algoritmo]
    ↓
Generar explicación sujeta a revisión           [Agente]
    ↓
Guardar y distribuir informe aprobado           [Automatización]
```

Un agente también puede utilizar algoritmos como herramientas. En ese caso, el algoritmo conserva su contrato determinista y el agente decide cuándo invocarlo dentro de los permisos concedidos.

## Ejemplo: facturación electrónica

| Etapa | Mecanismo | Motivo |
| --- | --- | --- |
| Recibir factura | Automatización | inicia y registra el flujo |
| Validar estructura y calcular impuestos | Algoritmos | aplica reglas explícitas |
| Generar XML y firmar | Algoritmos | requiere resultados reproducibles |
| Enviar y consultar estado | Automatización | coordina integraciones y estados |
| Interpretar un rechazo complejo | Agente | relaciona mensajes, contexto e historial |
| Aprobar la corrección o reenvío | Humano o regla autorizada | controla el efecto de negocio |
| Actualizar el ERP | Automatización | ejecuta una transición verificable |

El agente de diagnóstico puede proponer una causa y una solución con evidencia, pero no debe modificar o reenviar la factura si esa acción queda fuera de sus permisos.

## Criterios de diseño para agentes

Antes de incorporar un agente, la decisión arquitectónica debe documentar:

1. la responsabilidad de dominio que asumirá;
2. por qué un algoritmo o una automatización determinista no son suficientes;
3. las entradas, salidas y métricas de calidad;
4. los datos y herramientas a los que tendrá acceso;
5. las acciones permitidas y prohibidas;
6. el mecanismo de validación independiente;
7. las condiciones de escalamiento humano;
8. los riesgos, fallos esperables y mecanismos de recuperación;
9. el costo y la latencia aceptables;
10. la estrategia para reemplazarlo o degradar el servicio de forma segura.

## Principios resultantes

### Principio de selección tecnológica

Cada responsabilidad debe implementarse con el mecanismo más simple y confiable que satisfaga el requisito.

### Principio de responsabilidad del agente

Un agente representa una responsabilidad delimitada del dominio, no una tecnología ni una colección arbitraria de herramientas.

### Principio de control arquitectónico

La arquitectura decide dónde utilizar IA. La IA no decide por sí misma dónde debe utilizarse ni amplía su alcance, herramientas o permisos.

### Principio de validación proporcional

Cuanto mayores sean la incertidumbre, los privilegios y el impacto potencial, mayor debe ser la independencia y profundidad de la validación.

