# Factura Electrónica: ingeniería determinista para un dominio fiscal

> **Repositorio fuente:** [rfconsulting/facturaElectronica](https://github.com/rfconsulting/facturaElectronica)
>
> **Instantánea analizada:** [`bba7bcd`](https://github.com/rfconsulting/facturaElectronica/commit/bba7bcda7ff4eef1c8abc84106bc5038ed3312cd), 23 de agosto de 2026
>
> **Estado del caso:** análisis de repositorio; no constituye homologación fiscal, auditoría de seguridad ni verificación del entorno productivo.

## Resumen

Factura Electrónica es una aplicación web para administrar clientes y artículos y emitir facturas electrónicas de Panamá mediante The Factory HKA. Utiliza Node.js, Express, MySQL y un frontend HTML, CSS y JavaScript sin framework.

El proyecto es un caso útil del playbook porque muestra una aplicación deliberada de la secuencia:

```text
Problema → Brief → Arquitectura y ADR → Especificaciones
        → Implementación y pruebas → Runbooks → Preparación operativa
```

Su aportación principal no es utilizar IA dentro del producto. Es mostrar dónde **no** delegar responsabilidades a IA: cálculos fiscales, secuencias, idempotencia, autorización, aislamiento empresarial y cambios de estado permanecen bajo algoritmos y automatizaciones deterministas.

## Método y límites del análisis

Se inspeccionaron la documentación, el esquema de datos, las rutas, servicios, scripts, pruebas y los cuatro commits existentes en la instantánea indicada.

La evidencia se clasifica así:

- **documentado:** existe una decisión, especificación o procedimiento;
- **implementado:** el código contiene el control descrito;
- **probado en el repositorio:** existe una prueba automatizada pertinente;
- **pendiente de evidencia operativa:** requiere ejecución, homologación, observación o aprobación fuera del repositorio.

No se instalaron dependencias ni se ejecutó la suite del proyecto durante este análisis. La presencia de pruebas demuestra intención verificable, no que hayan pasado en un entorno determinado.

## 1. Problema y dominio

El [brief del proyecto](https://github.com/rfconsulting/facturaElectronica/blob/bba7bcda7ff4eef1c8abc84106bc5038ed3312cd/docs/BRIEF_PROYECTO.md) delimita el problema: emitir documentos fiscales electrónicos en Panamá, conservar maestros confiables y migrar datos desde Zoho sin perder clasificación ni trazabilidad.

El dominio impone invariantes que condicionan la arquitectura:

- totales fiscales recalculados en servidor;
- consecutivos reservados que no se reutilizan;
- resultado remoto potencialmente incierto;
- separación entre demo y producción;
- fotografía inmutable del payload emitido;
- datos y configuración aislados por empresa;
- credenciales fiscales que el navegador puede reemplazar, pero no recuperar.

También se documenta fuera de alcance: notas de crédito o débito, contingencia, descuentos, retenciones, inventario cuantitativo y otros procesos que requieren reglas propias. Hacer visible ese límite evita implementar por analogía responsabilidades fiscales todavía no especificadas.

## 2. Desarrollo guiado por especificaciones

La documentación del repositorio forma una cadena trazable:

| Artefacto | Responsabilidad |
| --- | --- |
| [BRIEF_PROYECTO](https://github.com/rfconsulting/facturaElectronica/blob/bba7bcda7ff4eef1c8abc84106bc5038ed3312cd/docs/BRIEF_PROYECTO.md) | problema, alcance, roles y criterios transversales |
| [ARQUITECTURA](https://github.com/rfconsulting/facturaElectronica/blob/bba7bcda7ff4eef1c8abc84106bc5038ed3312cd/docs/ARQUITECTURA.md) | límites, fuentes de verdad, persistencia e integraciones |
| [ADR-001](https://github.com/rfconsulting/facturaElectronica/blob/bba7bcda7ff4eef1c8abc84106bc5038ed3312cd/docs/ADR-001-stack-autenticacion.md) | stack y sesiones opacas almacenadas en servidor |
| [SPEC-001 a SPEC-008](https://github.com/rfconsulting/facturaElectronica/tree/bba7bcda7ff4eef1c8abc84106bc5038ed3312cd/docs) | contratos para autenticación, emisión, MFA, configuración, maestros, POS y multiempresa |
| [Pruebas](https://github.com/rfconsulting/facturaElectronica/tree/bba7bcda7ff4eef1c8abc84106bc5038ed3312cd/test) | controles automatizados sobre reglas críticas |
| [Runbooks](https://github.com/rfconsulting/facturaElectronica/tree/bba7bcda7ff4eef1c8abc84106bc5038ed3312cd/docs) | despliegue, observabilidad, respaldo y restauración |

Esto corresponde directamente con el ciclo de ingeniería del playbook: el código aparece después de hacer explícitos problema, arquitectura, restricciones y especificaciones.

## 3. Arquitectura y asignación de responsabilidades

La [arquitectura](https://github.com/rfconsulting/facturaElectronica/blob/bba7bcda7ff4eef1c8abc84106bc5038ed3312cd/docs/ARQUITECTURA.md) mantiene al servidor como frontera de confianza: Express autoriza, valida, recalcula y realiza integraciones; MySQL conserva sesiones, configuración, secuencias, auditoría y fotografías fiscales.

### Algoritmos

- validación condicional de receptor y líneas;
- recálculo de subtotal, ITBMS y total;
- generación del documento fiscal;
- fingerprint canónico de la intención de emisión;
- cifrado y descifrado autenticado de secretos;
- verificación TOTP.

Estas responsabilidades tienen contratos reproducibles y no obtienen valor de una salida probabilística.

### Automatizaciones

- autenticación, sesión y desafío MFA;
- importación con vista previa, validación y confirmación;
- reserva de consecutivo, persistencia, envío y reconciliación;
- cambio de empresa activa con revalidación de membresía;
- despliegue, readiness, respaldo y restauración.

La automatización coordina estados e integraciones sin delegar sus invariantes.

### Agentes

La instantánea no integra un agente de IA en el flujo operativo. Es una decisión coherente con el [principio de selección del mecanismo](../playbook/responsibility-allocation.md): ninguna responsabilidad fiscal necesita razonamiento probabilístico para ser correcta.

Usos futuros razonables, siempre fuera de la autoridad fiscal, podrían incluir:

- explicar rechazos y relacionarlos con documentación;
- clasificar incidencias y reunir evidencia;
- proponer causas de inconsistencias para revisión;
- preparar una conciliación o respuesta de soporte;
- resumir evidencia operativa.

Un agente no debería calcular impuestos, reservar consecutivos, emitir, reenviar, autorizar documentos ni modificar estados tributarios. Como máximo propondría una acción; algoritmos, automatizaciones y responsables autorizados conservarían la validación y ejecución.

## 4. Integridad fiscal e idempotencia

La [SPEC-002](https://github.com/rfconsulting/facturaElectronica/blob/bba7bcda7ff4eef1c8abc84106bc5038ed3312cd/docs/SPEC-002-emision-hka.md) define:

- bloqueo transaccional de la secuencia antes de llamar al proveedor;
- clave idempotente única por empresa;
- conflicto si la misma clave se reutiliza con otro payload;
- estado `uncertain` ante un resultado remoto ambiguo;
- reconciliación antes de cualquier nueva emisión;
- persistencia separada del resultado fiscal y de la auditoría.

Las [pruebas HTTP de idempotencia](https://github.com/rfconsulting/facturaElectronica/blob/bba7bcda7ff4eef1c8abc84106bc5038ed3312cd/test/invoice-idempotency.integration.test.js) comprueban que un reintento devuelve la factura original sin invocar otra vez al proveedor, que un payload distinto genera conflicto y que la unicidad incluye `company_id`.

El historial registra una evolución concreta:

1. [`f8ab308`](https://github.com/rfconsulting/facturaElectronica/commit/f8ab308b75afe5c3853610c62a0b2445dcc625c9): línea base inicial;
2. [`f236571`](https://github.com/rfconsulting/facturaElectronica/commit/f2365713113bf34144c80dce29dce87c3ae26569): evita que un fallo de auditoría altere un estado fiscal ya persistido;
3. [`d47e1e7`](https://github.com/rfconsulting/facturaElectronica/commit/d47e1e76dadbd53c52889546339aabfb1368bfbb): idempotencia persistente y pruebas de integración HTTP;
4. [`bba7bcd`](https://github.com/rfconsulting/facturaElectronica/commit/bba7bcda7ff4eef1c8abc84106bc5038ed3312cd): ajustes posteriores de idempotencia.

Este historial muestra el ciclo técnico del playbook: implementación, hallazgo, corrección y fortalecimiento de la evidencia.

## 5. Seguridad y límites Zero Trust

### Secretos write-only

La [SPEC-004](https://github.com/rfconsulting/facturaElectronica/blob/bba7bcda7ff4eef1c8abc84106bc5038ed3312cd/docs/SPEC-004-configuracion-segura.md) separa configuración operacional de secretos. El frontend puede establecer o reemplazar credenciales HKA, pero la API de estado devuelve solamente metadatos.

Los secretos se cifran con AES-256-GCM usando una `CONFIG_MASTER_KEY` independiente de la clave MFA. La [prueba del servicio criptográfico](https://github.com/rfconsulting/facturaElectronica/blob/bba7bcda7ff4eef1c8abc84106bc5038ed3312cd/test/secret-crypto.test.js) verifica el contexto autenticado y el fallo explícito cuando falta la clave maestra.

Esto materializa el patrón [Secret Management and Server-Side Boundaries](../playbook/security/secret-management.md): el navegador solicita que el servidor use una capacidad, pero no necesita recuperar el secreto.

### MFA y step-up

La [SPEC-003](https://github.com/rfconsulting/facturaElectronica/blob/bba7bcda7ff4eef1c8abc84106bc5038ed3312cd/docs/SPEC-003-mfa.md) exige TOTP para administradores, limita intentos y cifra el secreto en reposo. La configuración fiscal requiere MFA reciente, CSRF, rate limit y respuestas `no-store`.

El step-up reduce la confianza implícita de una sesión ya autenticada y se alinea con [Least Privilege and Step-Up Authorization](../playbook/security/least-privilege.md).

### Aislamiento multiempresa

La [SPEC-008](https://github.com/rfconsulting/facturaElectronica/blob/bba7bcda7ff4eef1c8abc84106bc5038ed3312cd/docs/SPEC-008-aislamiento-multiempresa.md) establece `tenant`, empresa activa y membresía como límites. El middleware revalida esos elementos en cada petición y las consultas combinan el identificador solicitado con `company_id`.

Las [pruebas de multitenancy](https://github.com/rfconsulting/facturaElectronica/blob/bba7bcda7ff4eef1c8abc84106bc5038ed3312cd/test/multitenancy.test.js) comprueban presencia de la frontera empresarial en el esquema y en consultas operativas. Este control aborda un riesgo central de SaaS: un usuario válido intentando acceder a recursos de otra empresa.

## 6. Operación y observabilidad

El repositorio documenta:

- liveness y readiness separados;
- métricas Prometheus protegidas;
- logs correlacionados sin cuerpos ni credenciales;
- alertas iniciales para errores, latencia, auditoría y facturas inciertas;
- verificación de readiness de producción;
- despliegue y reversión;
- respaldo con checksum y restauración aislada.

El [runbook de observabilidad](https://github.com/rfconsulting/facturaElectronica/blob/bba7bcda7ff4eef1c8abc84106bc5038ed3312cd/docs/RUNBOOK-OBSERVABILIDAD.md) distingue estar vivo de estar listo para tráfico. El [runbook de respaldo](https://github.com/rfconsulting/facturaElectronica/blob/bba7bcda7ff4eef1c8abc84106bc5038ed3312cd/docs/RUNBOOK-RESPALDO-RESTAURACION.md) propone RPO, RTO y retención, pero marca como pendiente la evidencia real de restauración.

Esa distinción es importante: poseer un runbook no demuestra que una restauración funcione dentro del tiempo objetivo.

## 7. Correspondencia con los Quality Gates

| Gate | Evidencia localizada | Estado de esta revisión |
| --- | --- | --- |
| Problem Ready | brief, alcance, roles e invariantes | documentado |
| Architecture Ready | arquitectura, ADR, specs, límites y amenazas parciales | documentado e implementado parcialmente |
| Implementation Ready | especificaciones numeradas y criterios transversales | documentado; falta registro por iteración |
| Security Ready | pruebas de validación, MFA, secretos, tenants e idempotencia | evidencia en repositorio; suite no ejecutada aquí |
| Release Ready | `ops:check`, health, métricas y runbooks | documentado; requiere evidencia del entorno |
| Production Verified | homologación, restauración y observación real | pendiente de evidencia operativa |

El proyecto todavía no conserva una decisión formal por cada gate con aprobadores, excepciones y vencimientos. Adoptar el [registro mínimo de gates](../quality-gates/README.md#registro-mínimo-de-decisión) permitiría transformar los controles dispersos en una cadena explícita de aprobación.

## 8. Mobile-first

La interfaz incluye `viewport`, etiquetas, regiones `aria-live`, navegación responsive y breakpoints para módulos principales. Esto demuestra adaptación móvil inicial.

No se encontró evidencia formal de:

- viewport mínimo soportado;
- presupuesto de JavaScript, peso o rendimiento;
- pruebas de tacto, teclado, zoom, reflujo y lector de pantalla;
- condiciones de red degradada;
- métricas de experiencia real segmentadas por dispositivo;
- ejecución del checklist Mobile Experience Ready.

Por tanto, el estado correcto es **responsive implementado, mobile-first aún no verificado**. El siguiente paso es aplicar [Mobile-First Engineering](../playbook/mobile-first.md) y conservar la evidencia del [checklist](../checklists/mobile-experience-ready.md).

## 9. Brechas y evolución recomendada

### Secret manager externo

AES-256-GCM con una clave separada es un límite válido, pero la operación todavía depende de custodiar `CONFIG_MASTER_KEY` fuera de MySQL. Una evolución posible es usar identidad de carga y un gestor externo para obtener secretos de corta duración o referencias controladas. La decisión requiere evaluar proveedor, disponibilidad, recuperación, costo y riesgo; no es un reemplazo automático.

### Evidencia de gates

Vincular cada SPEC o release con:

- evidencia automática;
- aprobación humana;
- bloqueos encontrados;
- excepciones con propietario y vencimiento;
- verificación posterior al despliegue.

### Evidencia operativa

Completar y publicar de forma segura:

- homologación aplicable;
- prueba de restauración con RTO observado;
- resultados de `ops:check` por release;
- métricas iniciales y ajuste de umbrales;
- reconciliaciones de estados inciertos, si ocurrieron;
- evidencia Mobile Experience Ready.

### Agentes futuros

Antes de incorporar un agente de diagnóstico, documentar un [contrato de autoridad](../playbook/security/agent-permissions.md): solo lectura por defecto, datos mínimos, fuentes autorizadas, salida estructurada con evidencia, prohibición de emitir o reenviar y escalamiento humano obligatorio.

## 10. Aprendizajes para el playbook

1. **La IA no necesita aparecer en el producto para que el proyecto demuestre ingeniería asistida por IA.** La responsabilidad final permanece expresada en especificaciones, código determinista y pruebas.
2. **La ambigüedad remota debe convertirse en un estado del dominio.** `uncertain` evita tratar un timeout como fracaso definitivo y duplicar efectos fiscales.
3. **La idempotencia pertenece al negocio, no solo al transporte.** Su clave se vincula con empresa, intención y payload persistido.
4. **La auditoría no debe corromper la transacción que observa.** Un fallo al registrar evidencia no puede reescribir un resultado fiscal ya confirmado.
5. **Los secretos write-only reducen la autoridad del cliente.** Poder reemplazar una credencial no implica poder recuperarla.
6. **Multiempresa exige autorización por recurso.** Una sesión válida no sustituye el filtro de empresa en cada consulta.
7. **Readiness no equivale a producción verificada.** Scripts y runbooks preparan la operación; homologación, restauración y métricas aportan la evidencia final.
8. **Responsive no equivale a mobile-first.** La adaptación visual necesita presupuestos, condiciones de prueba y validación accesible.

## Conclusión

Factura Electrónica demuestra la aplicación deliberada del enfoque Engineering First en un dominio con consecuencias fiscales. Su mayor fortaleza es mantener las responsabilidades sensibles en mecanismos explícitos y verificables, y rodear la implementación con especificaciones, pruebas y procedimientos operativos.

El caso también conserva límites honestos: no demuestra todavía la operación productiva, una restauración exitosa, el cumplimiento completo de los gates ni una experiencia mobile-first validada. Esas brechas no invalidan el diseño; definen la siguiente iteración y la evidencia que debe producir.
