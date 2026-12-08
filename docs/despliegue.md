# Despliegue

Estado: **pendiente**. Completar después de publicar.

## Configuración en Vercel

- Root Directory: `apps/web`
- Incluir archivos fuera del directorio raíz: activado
- Install Command: `npm install --prefix ../.. && npm install`
- Variable: `NEXT_PUBLIC_NEXO_API=https://frontend-ucaldas-yanethm.fly.dev/api/nexo/v2`

## Resultado

- URL de producción:
- Commit desplegado:
- `node scripts/verificar.ts <URL>`:
- Prueba de recorrido:

## Rollback

Vercel → Deployments → versión anterior → Instant Rollback. Fecha del ensayo, commit y duración:
