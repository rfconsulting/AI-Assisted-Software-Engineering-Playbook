# Checklist de despliegue

## Identificación

- Versión o commit:
- Entorno:
- Responsable:
- Ventana:

## Antes

- [ ] Pruebas y análisis estático aprobados.
- [ ] Dependencias auditadas.
- [ ] Artefacto inspeccionado y sin secretos.
- [ ] Variables requeridas documentadas.
- [ ] Migraciones verificadas en un entorno controlado.
- [ ] Respaldo confirmado cuando aplica.
- [ ] Plan de reversión practicable.
- [ ] Comunicación y responsables definidos.

## Durante

- [ ] Desplegar el artefacto exacto aprobado.
- [ ] Registrar hora y resultado de cada migración.
- [ ] No revelar secretos en terminal o logs.
- [ ] Detenerse ante una condición no prevista de alto impacto.

## Después

- [ ] Endpoint de salud operativo.
- [ ] Flujo público principal verificado.
- [ ] Autenticación y permisos críticos verificados.
- [ ] Escritura y lectura de datos verificadas.
- [ ] Logs revisados.
- [ ] Métricas dentro de umbrales.
- [ ] Versión desplegada registrada.

## Reversión

- Señales que obligan a revertir:
- Procedimiento:
- Responsable:
- Verificación posterior:

## Resultado

- Estado final:
- Incidentes:
- Evidencia:
- Acciones de seguimiento:
