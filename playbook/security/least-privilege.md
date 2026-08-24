# Least Privilege and Step-Up Authorization

El menor privilegio limita cada identidad al conjunto mínimo de recursos y acciones necesarios, durante el tiempo necesario y bajo las condiciones apropiadas.

## Diseño de permisos

Los permisos deben expresar una capacidad concreta:

```text
Identidad + acción + recurso + alcance + condiciones + duración
```

Evita roles genéricos como `admin` cuando pueden separarse lectura, aprobación, ejecución, configuración y auditoría.

## Reglas

- negar por defecto;
- separar identidades humanas, servicios y agentes;
- separar lectura, propuesta, aprobación y ejecución;
- restringir por tenant, recurso, entorno y operación;
- utilizar credenciales temporales cuando sea posible;
- revisar y revocar permisos inactivos;
- impedir que una identidad amplíe sus propios privilegios;
- registrar el uso de capacidades sensibles.

## Step-up authentication and authorization

Una sesión válida puede ser insuficiente para una acción de alto impacto. Se requiere una verificación adicional cuando cambia el nivel de riesgo, por ejemplo:

- revelar o rotar credenciales;
- modificar permisos;
- aprobar pagos o cambios irreversibles;
- exportar datos sensibles;
- desplegar en producción;
- permitir que un agente ejecute una acción con efectos materiales.

El step-up debe ser reciente, estar ligado a la acción y no convertirse en una elevación permanente de toda la sesión.

## Evidencia esperada

- matriz de permisos y separación de funciones;
- pruebas negativas por identidad, acción y recurso;
- expiración y revocación verificadas;
- registro de elevaciones y acciones privilegiadas;
- revisión periódica de accesos y excepciones.

