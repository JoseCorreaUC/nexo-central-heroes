# Despliegue

Estado: publicado en Vercel el 8 de diciembre de 2026.

## Configuración en Vercel

- Root Directory: `apps/web`
- Incluir archivos fuera del directorio raíz: activado
- Install Command: `npm install --prefix ../.. && npm install`
- Variable: `NEXT_PUBLIC_NEXO_API=https://frontend-ucaldas-yanethm.fly.dev/api/nexo/v2`

## Resultado

- URL de producción: https://nexo-central-heroes.vercel.app
- Primer commit desplegado: `796bc81`
- `node scripts/verificar.ts https://nexo-central-heroes.vercel.app`: `{ lista: true, frontend: 200, api: 200 }`
- Pruebas E2E contra producción: 4 públicas en verde. `recorrido.spec.ts` pendiente (requiere cuenta propia).

## Rollback

Vercel → Instant Rollback → versión anterior.

Ensayo del 8 de diciembre de 2026: de `40f2d3d` a `796bc81`. El cambio de dominio tardó menos de un minuto y `verificar.ts` devolvió `lista: true` durante el rollback. Después se deshizo con «Manage → Confirm» y producción volvió a `40f2d3d`. Mientras hay un rollback activo, Vercel no promueve despliegues nuevos.
