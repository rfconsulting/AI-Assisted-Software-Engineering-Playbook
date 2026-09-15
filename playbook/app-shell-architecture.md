# App Shell Architecture

> **App Shell Architecture es un patrón arquitectónico global que separa una interfaz persistente del contenido variable y coordina HTML, CSS, JavaScript y, cuando aplica, capacidades PWA.**

Este playbook la adopta como preferencia para aplicaciones web con navegación recurrente entre vistas. No es una técnica exclusiva de un framework ni equivale por sí sola a una SPA o una PWA. Su conveniencia debe confirmarse según el producto, la navegación, el rendimiento, la accesibilidad y la complejidad operativa.

## 1. Modelo arquitectónico

La interfaz se divide en dos responsabilidades:

- **Shell persistente:** marco estable que contiene navegación, barra lateral, cabecera, pie y otros elementos compartidos.
- **Viewport o workspace:** región principal cuyo contenido cambia al navegar o al seleccionar una tarea.

Una estructura semántica de referencia es:

```html
<div class="app-shell">
  <aside class="app-sidebar">...</aside>
  <div class="app-frame">
    <header class="app-topbar">...</header>
    <main class="app-content" id="app-content">...</main>
  </div>
</div>
```

Los nombres de clase son convenciones, no contratos obligatorios. La semántica, el orden de lectura y los landmarks deben mantenerse aunque cambie la implementación.

## 2. HTML y CSS: el cascarón

HTML define las regiones persistentes y el destino del contenido variable. CSS conserva la geometría del shell mediante `grid`, `flexbox` o posicionamiento cuando esté justificado.

La implementación debe:

- evitar parpadeos, saltos y cambios de tamaño innecesarios entre vistas;
- reservar espacio para regiones persistentes y contenido asíncrono;
- permitir reflujo y adaptación a viewports estrechos sin ocultar tareas críticas;
- conservar navegación, foco, zoom y landmarks accesibles;
- evitar que `position: fixed` impida desplazamiento, enfoque o uso del teclado;
- representar explícitamente estados de carga, vacío, error, éxito y falta de conexión.

El shell no debe convertirse en un contenedor rígido que fuerce la misma composición para todas las tareas. Las vistas pueden necesitar layouts distintos dentro del workspace.

## 3. JavaScript: navegación y renderizado

JavaScript aporta dinamismo cuando el producto lo requiere:

- el enrutado cliente sincroniza vista, URL, historial y navegación adelante/atrás;
- el contenido de la ruta activa se carga o renderiza dentro del workspace;
- la carga diferida evita descargar código y datos ajenos a la tarea actual;
- los límites de error impiden que el fallo de una vista inutilice todo el shell;
- el foco y el título del documento se actualizan de forma comprensible al navegar;
- las solicitudes obsoletas se cancelan o descartan para evitar condiciones de carrera.

El shell puede utilizar rutas por hash o la History API. La elección debe documentar compatibilidad con el servidor, deep links, marcadores, analítica y recuperación ante errores. Alternar bloques con `hidden` o `.active` es navegación local, pero no sustituye el enrutado cuando la vista debe tener una URL durable.

## 4. Service Worker y caché PWA

Cuando existe una necesidad validada de instalación, carga repetida rápida o resiliencia offline, un service worker puede precachear los recursos versionados del shell: HTML base, CSS, JavaScript esencial, fuentes e iconos.

La estrategia debe distinguir:

- **recursos estáticos del shell**, que pueden versionarse y servirse desde caché;
- **contenido dinámico**, que requiere una política explícita por tipo de dato;
- **datos sensibles o personalizados**, que no deben almacenarse sin necesidad, límites y protección definidos.

Cada PWA debe especificar actualización, invalidación, fallback offline, caducidad, cuota y recuperación de caché. Un service worker desactualizado puede mantener una interfaz incompatible con la API; por eso se prueban tanto la primera carga como las actualizaciones entre versiones.

App Shell Architecture no obliga a instalar un service worker. La PWA es una capacidad opcional sustentada por requisitos, no una consecuencia automática del patrón.

## 5. Diferencias entre técnicas relacionadas

| Patrón o técnica | Mecanismo principal | Propósito |
| --- | --- | --- |
| Navegación por pestañas o secciones | HTML y CSS, con JavaScript ligero cuando sea necesario | Alternar contenido local mediante `hidden`, estado seleccionado o una clase activa. |
| SPA por hash o enrutado | JavaScript, URL e historial del navegador | Asociar la vista activa con una ruta durable y soportar marcadores y navegación adelante/atrás. |
| App Shell Architecture | Arquitectura global: HTML, CSS, JavaScript y service worker opcional | Separar UI persistente y contenido dinámico para ofrecer continuidad visual, cargas rápidas y resiliencia proporcional. |

Estas técnicas pueden combinarse, pero no son sinónimos. Una interfaz con pestañas puede no tener shell; una SPA puede reconstruir toda la pantalla en cada ruta; un app shell puede coexistir con renderizado del servidor.

## 6. Criterios de adopción

App Shell Architecture es la opción preferida cuando:

- varias vistas comparten navegación y marco visual;
- las personas cambian de sección con frecuencia;
- la continuidad perceptual y la carga incremental aportan valor;
- existe un límite claro entre UI estable y datos variables;
- el equipo puede sostener enrutado, estado, caché y actualizaciones.

Debe evaluarse otra solución cuando el producto es una página principalmente documental, cada ruta necesita un layout independiente, JavaScript aporta poco valor o el costo de mantener estado y caché supera la mejora de experiencia.

La decisión se registra mediante un ADR e incluye al menos alternativa de renderizado, límites del shell, estrategia de rutas, ownership del estado, presupuesto de JavaScript, comportamiento sin JavaScript y alcance offline.

## 7. Evidencia de aceptación

Una implementación no se considera lista solo porque el marco permanece visible. Debe existir evidencia de que:

- cada vista importante tiene una URL correcta y recuperable;
- recargar o abrir un deep link muestra la vista esperada;
- atrás y adelante conservan un historial coherente;
- navegación, título, foco y anuncios accesibles reflejan el cambio de vista;
- el shell no causa saltos de layout ni bloquea el viewport móvil;
- una vista fallida puede recuperarse sin inutilizar la aplicación completa;
- la caché no expone datos sensibles ni mezcla sesiones;
- primera carga, visitas repetidas, modo offline y actualización se comportan según lo acordado;
- las métricas de rendimiento demuestran el beneficio esperado frente a su complejidad.

El objetivo es una experiencia estable y comprensible, no mantener elementos visibles a cualquier costo. La arquitectura debe conservar URLs, semántica, seguridad y capacidad de evolución.
