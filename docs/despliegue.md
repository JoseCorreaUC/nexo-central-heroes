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

Vercel → Deployments → versión anterior → Instant Rollback. Fecha del ensayo, commit y duración:
