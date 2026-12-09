# NEXO · Central de héroes

Reto 4 (Sprint 3) de Frontend, Universidad de Caldas. Aplicación para explorar héroes, formar equipos, asignarlos a misiones y guardar operaciones por usuario con la API docente.

**Producción:** https://nexo-central-heroes.vercel.app

**Commit de entrega:** ver el último de `main` en [GitHub](https://github.com/JoseCorreaUC/nexo-central-heroes/commits/main).

## Instalación

Node 22.12 o superior.

```sh
npm ci                         # raíz: laboratorio, dominio y pruebas
npm ci --prefix apps/web       # aplicación Next.js
npm ci --prefix labs/signals   # laboratorio de signals
```

Copia `apps/web/.env.example` a `apps/web/.env.local` y ejecuta:

```sh
npm run dev --prefix apps/web      # aplicación en http://localhost:3000
npm run dev                        # laboratorio Vite
npm run dev --prefix labs/signals  # laboratorio de signals
```

## Comprobaciones

```sh
npm run lint && npm run typecheck && npm test && npm run build
npm run lint --prefix apps/web && npm run build --prefix apps/web
npx playwright test            # con la app corriendo
```

La prueba `recorrido.spec.ts` necesita `NEXO_ALIAS` y `NEXO_CLAVE` de una cuenta propia, escritas solo en la terminal. Sin ellas se omite. Para usar el Chrome instalado: `PW_CHANNEL=chrome`.

## Configuración de prueba

Registra tu propia cuenta desde `/ingresar` (opción «Crear cuenta»). No se publican credenciales. La cuenta coordinadora la habilita la docente.

## Estructura

| Carpeta | Contenido |
| --- | --- |
| `apps/web` | Aplicación Next.js (App Router) |
| `labs/vite` | Laboratorio React + Vite (API v1) |
| `labs/signals` | Comparación signals / useState |
| `packages/dominio` | Reglas y tipos compartidos |
| `packages/estilos` | Tokens de diseño |
| `wasm` | Media de potencia en WebAssembly |
| `tests`, `scripts`, `docs` | Pruebas, utilidades y documentación |

## Documentación

- [Matriz de 29 evidencias](docs/evidencias.md)
- [Decisiones técnicas y backlog](docs/decisiones.md)
- [Instalación y gestores](docs/instalacion.md)
- [Uso de IA](docs/ia.md)
- [Despliegue y rollback](docs/despliegue.md)
- [Guía de sustentación](docs/sustentacion.md)

## Recursos y licencia

El arte de los héroes, la imagen de Ciudad Nexo y la API son de la docente y se usan solo con fines educativos en este reto.
