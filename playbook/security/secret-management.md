# Secret Management and Server-Side Boundaries

Un secreto es cualquier valor que concede acceso o permite demostrar una identidad: claves privadas, tokens, credenciales, contraseñas, certificados o material equivalente.

## Principio del límite servidor

> El navegador nunca necesita recuperar un secreto del servidor para ejecutar una operación autorizada.

El cliente solicita una capacidad; el servidor autentica, autoriza y ejecuta la operación con credenciales que permanecen dentro de un límite controlado. Si un valor debe distribuirse al navegador para que la aplicación funcione, debe tratarse como público aunque su nombre o configuración lo llamen secreto.

## Reglas

- no incluir secretos en código, bundles, imágenes, documentación, prompts, URLs o respuestas al cliente;
- almacenar secretos en un gestor dedicado o mecanismo equivalente;
- inyectarlos en tiempo de ejecución con alcance mínimo;
- separar secretos por entorno, servicio y responsabilidad;
- rotarlos, revocarlos y auditar su uso;
- evitar registrarlos o incorporarlos a mensajes de error;
- no enviarlos a modelos, agentes o herramientas salvo necesidad aprobada y controles equivalentes;
- preferir credenciales de corta duración e identidades de carga sobre claves estáticas;
- impedir que una salida de IA construya o elija libremente credenciales.

## Ciclo de vida

```text
Crear → almacenar → conceder → usar → observar → rotar → revocar → eliminar
```

Cada secreto debe tener propietario, propósito, consumidores, entornos, condición de rotación y procedimiento de revocación.

## Controles verificables

- escaneo de repositorio, historial, artefactos y logs;
- pruebas que confirmen que las APIs no devuelven credenciales;
- inventario y revisión de permisos del gestor de secretos;
- rotación ensayada sin interrupción no planificada;
- alertas por uso anómalo o desde identidades inesperadas;
- respuesta documentada ante exposición.

Una exposición se trata como incidente: se revoca o rota primero y se investiga después. Eliminar el texto del último commit no invalida una credencial ya revelada.

