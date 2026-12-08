# Instalación

Requisito: Node 22.12 o superior (`node --version`).

## Gestor elegido: npm

Viene incluido con Node, no exige instalar nada más y genera un único lockfile (`package-lock.json`) que usan Vercel y la integración continua.

```sh
npm install   # primera vez, actualiza package-lock.json
npm ci        # instalación reproducible, respeta el lockfile
npm run dev   # laboratorio Vite
```

## Equivalencias con otros gestores

No se guardan sus lockfiles en el repositorio: mezclar lockfiles produce instalaciones distintas.

| Acción | npm | pnpm | Yarn |
| --- | --- | --- | --- |
| Importar el lockfile existente | (ya está) | `pnpm import` | `yarn import` (Yarn 1) |
| Instalación reproducible | `npm ci` | `pnpm install --frozen-lockfile` | `yarn install --frozen-lockfile` |
| Ejecutar un script | `npm run dev` | `pnpm dev` | `yarn dev` |
