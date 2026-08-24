# Mobile-First Engineering

> **Mobile-first no es una estrategia de CSS; es una restricción de diseño, arquitectura, rendimiento y experiencia de usuario.**

Cuando el contexto incluye dispositivos móviles, la experiencia se diseña primero para sus restricciones reales —pantalla, interacción, red, energía y capacidad del dispositivo— y después se amplía progresivamente hacia entornos con mayores capacidades.

Mobile-first no significa que todo producto deba tener una aplicación móvil ni que escritorio sea secundario. Significa que la decisión se basa en el contexto de uso y que los canales críticos reciben requisitos y evidencia explícitos desde el comienzo.

## 1. Contexto antes de interfaz

Antes de diseñar se investiga:

- qué dispositivos, navegadores y tamaños utilizan las personas;
- si el canal móvil es principal, ocasional o inexistente;
- si la aplicación se usa en campo, movimiento, exterior o con una sola mano;
- calidad, costo e intermitencia de la conexión;
- capacidad de los dispositivos y restricciones de batería;
- necesidades de accesibilidad, idioma y alfabetización digital;
- tareas críticas, frecuencia, duración y consecuencias de interrupción;
- necesidad real de instalación, operación offline, cámara, ubicación o notificaciones.

Las respuestas deben provenir de evidencia cuando sea posible: analítica respetuosa de la privacidad, investigación con usuarios, soporte, datos operativos o pruebas en condiciones representativas.

## 2. Restricciones arquitectónicas

Cuando mobile-first aplica, la arquitectura define como requisitos verificables:

### Presentación e interacción

- contenido y acciones críticas priorizados en pantallas estrechas;
- progressive enhancement y funcionalidad básica sin capacidades opcionales;
- ausencia de dependencias exclusivas de `hover`;
- objetivos táctiles con tamaño y separación acordados;
- navegación utilizable con tacto, teclado y tecnologías asistivas;
- formularios con etiquetas, tipos de entrada, mensajes y recuperación adecuados;
- orientación, zoom y reflujo sin pérdida de información u operación;
- confirmación proporcional para acciones destructivas o de alto impacto.

### Rendimiento y entrega

- presupuesto por ruta para HTML, CSS, JavaScript, fuentes e imágenes;
- límites de carga, interacción y estabilidad visual bajo condiciones acordadas;
- JavaScript no esencial diferido o eliminado;
- imágenes adaptativas, formatos eficientes y dimensiones reservadas;
- caché, compresión y estrategia de fuentes explícitas;
- pruebas con dispositivo y red representativos, no solo en un equipo de desarrollo;
- telemetría de experiencia real cuando sea segura y proporcional.

### Red, estado y resiliencia

- estados visibles de carga, éxito, vacío, error y reintento;
- protección contra envíos duplicados e interrupciones;
- persistencia segura del progreso en tareas largas o formularios;
- timeouts, cancelación, reintentos e idempotencia definidos;
- degradación comprensible cuando una capacidad o integración falla;
- alcance offline o PWA decidido por necesidad, no asumido automáticamente.

### Seguridad y privacidad

- ningún secreto incorporado en el cliente;
- autorización y validación repetidas en el servidor;
- almacenamiento local minimizado y protegido según sensibilidad;
- datos sensibles ocultos en notificaciones, previews, logs y cachés;
- permisos del dispositivo solicitados en contexto y solo cuando son necesarios;
- sesiones, step-up y recuperación diseñados para dispositivos compartidos o perdidos.

## 3. Presupuestos verificables

El playbook no prescribe una cifra universal. Cada producto registra valores medibles según usuarios y contexto:

| Presupuesto | Decisión requerida |
| --- | --- |
| Viewport | ancho mínimo y rango de dispositivos que deben funcionar |
| Peso | máximo inicial y total por ruta crítica |
| JavaScript | máximo transferido, ejecutado y bloqueante |
| Imágenes y fuentes | formatos, variantes, carga y límites |
| Rendimiento | métricas, percentil, dispositivo y red objetivo |
| Interacción | tamaño táctil, teclado, foco, zoom y reflujo |
| Resiliencia | latencia, pérdida de conexión, reintento y recuperación |
| Accesibilidad | estándar objetivo, herramientas y validación humana |

Un presupuesto sin entorno de medición no es verificable. Deben registrarse dispositivo, viewport, red, caché, versión y herramienta utilizada.

## 4. Mobile Experience Ready

Mobile Experience Ready es un control transversal dentro de los gates existentes. Una iteración con canal móvil no avanza cuando:

- una tarea crítica falla en el viewport mínimo acordado;
- existe scroll horizontal no intencional;
- una acción requiere `hover` o precisión de puntero;
- los controles táctiles incumplen el tamaño o separación definidos;
- un formulario pierde datos, contexto o recuperación ante interrupciones;
- teclado, foco, lector de pantalla, zoom o reflujo impiden completar el flujo;
- contenido o acciones críticas dependen de JavaScript no justificado;
- se excede un presupuesto móvil sin excepción aprobada;
- una conexión lenta o intermitente produce estados ambiguos o duplicados;
- la aplicación no ofrece una degradación segura ante el fallo de una capacidad.

La evidencia mínima se detalla en el [checklist Mobile Experience Ready](../checklists/mobile-experience-ready.md) y se integra en los [quality gates](../quality-gates/README.md).

## 5. Agentes en canales móviles

La inteligencia del agente no compensa una interfaz torpe. Su contrato debe incluir el canal de interacción:

- información prioritaria visible antes de detalles secundarios;
- longitud, estructura y expansión progresiva de las respuestas;
- streaming, carga, cancelación y recuperación;
- manejo de respuestas extensas, tablas, código y referencias;
- confirmación de acciones sensibles y resumen del efecto;
- comportamiento con conectividad lenta, pérdida de sesión o reintento;
- persistencia segura de borradores y contexto;
- alternativa cuando el agente no está disponible o no tiene suficiente confianza;
- accesibilidad de estados, mensajes y contenido generado;
- límites de costo, datos y permisos que no dependen del cliente.

El agente puede proponer o preparar una acción, pero la interfaz y el servidor conservan las validaciones, confirmaciones y autorizaciones necesarias.

## 6. Evidencia por ciclo

| Ciclo | Evidencia esperada |
| --- | --- |
| Ingeniería | contexto de dispositivos, tareas, red, accesibilidad y presupuestos |
| Técnico | diseños estrechos primero, implementación progresiva y pruebas reproducibles |
| Operativo | métricas reales segmentadas por canal, fallos, abandono y nuevas iteraciones |

El objetivo no es lograr una captura visual correcta. Es permitir que las personas completen las tareas críticas con confiabilidad bajo las restricciones reales de su contexto.

