# Guía para la sustentación de NEXO

- App: https://nexo-central-heroes.vercel.app
- Repositorio: https://github.com/JoseCorreaUC/nexo-central-heroes
- Local: `npm ci && npm ci --prefix apps/web`, luego `npm run dev --prefix apps/web` (http://localhost:3000)
- Cada cambio que subas a `main` se publica solo en Vercel en 1 o 2 minutos.

## 1. Demostración de 5 minutos (guion)

1. **Portada** (`/`): se renderiza en el servidor, las misiones vienen de la API. Imagen con `next/image` y `priority`.
2. **Catálogo** (`/catalogo`): SSR. Filtra por nombre y rol; la URL cambia y se puede compartir (`?nombre=Cobalto&rol=Soporte`).
3. **Expediente** (`/heroes/3`): ruta dinámica; `/heroes/999` muestra «no encontrado».
4. **Formación** (`/formacion/1`): reclutar 2 a 4 héroes; coste, potencia (WASM) y roles se calculan al instante; los requisitos pendientes salen en rojo. «Ver briefing» consulta la misión por GraphQL.
5. **Ingresar** y guardar el equipo, asignarlo a la misión.
6. **Mis equipos**: editar, cambiar misión, quitar asignación, eliminar. Recargar la página obliga a ingresar de nuevo (la sesión está solo en memoria).
7. **Coordinación**: con la cuenta operadora sale «Acceso denegado» (403); con la coordinadora se publica una misión.
8. **Código**: `packages/dominio` (reglas puras y probadas), `apps/web/lib` (cliente de la API), `packages/estilos` (tokens), `.github/workflows/ci.yml`.

## 2. Mapa rápido: qué archivo hace qué

| Si te piden… | Mira |
| --- | --- |
| Reglas del equipo (2 a 4, coste, roles, potencia) | `packages/dominio/reglas.ts`, `resumir.ts`, `equipoReducer.ts` |
| Cálculo de potencia (JS y WASM) | `packages/dominio/potencia.ts`, `wasm/potencia.wat` |
| Pantalla de formación | `apps/web/components/PanelEquipo.tsx`, `ListaHeroes.tsx`, `TarjetaHeroe.tsx` |
| Llamadas a la API | `apps/web/lib/servicios.ts`, `operaciones.ts`, `autenticacion.ts`, `consultas.ts` |
| Errores 401/403/404/409 | `apps/web/lib/errores.ts`, `context/sesion.tsx` |
| Validación de formularios | `apps/web/lib/formulario.ts`, `lib/misiones.ts`, `FormularioAcceso.tsx` |
| Estilos y colores | `packages/estilos/*.css`, `apps/web/app/app.css` |
| Sesión y equipo globales | `apps/web/context/sesion.tsx`, `equipo.tsx` |

## 3. Cambios que puede pedir la profesora (con la solución)

Después de cada cambio: guarda, mira el resultado en `localhost:3000`, ejecuta `npm test` si tocaste reglas, y `git add -A && git commit -m "…" && git push`.

### Reglas del equipo

1. **Permitir hasta 5 héroes (en vez de 4).** Cambia el 4 en: `packages/dominio/equipoReducer.ts` (`estado.length >= 4`), `reglas.ts` (`equipo.length > 4`), `apps/web/lib/formulario.ts` (`.max(4`), `PanelEquipo.tsx` (`.max(4` y `Math.max(0, 4 - …)` y el texto «de 4 héroes»), `TarjetaHeroe.tsx` (`ids.length >= 4`) y `EditarEquipo.tsx` (`campos.length < 4`). La API sigue rechazando más de 4 con 400: explica que el servidor tiene la última palabra.
2. **Exigir mínimo 3 héroes.** `reglas.ts` (`equipo.length < 2`), `formulario.ts` (`.min(2`) y `PanelEquipo.tsx` (`.min(2`).
3. **Cambiar la fórmula de potencia** (por ejemplo, la fuerza vale el doble). En `packages/dominio/resumir.ts` cambia `(fuerza + inteligencia + velocidad) / 3` por `(fuerza * 2 + inteligencia + velocidad) / 4`; hazlo igual en `mediaJs` (`potencia.ts`) y en `wasm/potencia.wat`. Para recompilar WASM: `npx wat2wasm wasm/potencia.wat -o labs/vite/public/potencia.wasm` y copia el archivo a `apps/web/public/`. Actualiza `tests/equipo.test.ts` (espera 211 con la fórmula original).
4. **Exigir que el equipo tenga un rol concreto** (por ejemplo, siempre un Soporte). En `reglas.ts` añade `if (!roles.includes("Soporte")) problemas.push("Falta un Soporte.")`.
5. **Mostrar el presupuesto restante.** En `PanelEquipo.tsx`, junto a «Coste», añade `Restante {mision.presupuesto - coste}`.
6. **Bloquear «Guardar equipo» si no cumple la misión.** En `PanelEquipo.tsx`, en el botón: `disabled={isSubmitting || problemas.length > 0}`.
7. **Nombre mínimo de 5 caracteres.** `formulario.ts` (`.min(5, "Mínimo 5 caracteres")`); también lo usa el formulario del panel porque reutiliza `equipoSchema.shape.nombre`.
8. **Impedir héroes de un mismo rol repetido.** `reglas.ts`: compara `new Set(equipo.map(h => h.rol)).size !== equipo.length`.

### Catálogo y filtros

9. **Filtro por coste máximo.** En `ListaHeroes.tsx` añade un `<input type="number">`, léelo con `parametros.get("max")` y filtra `h.coste <= Number(max)`. Para compartirlo en la URL, extiende `serializarFiltros` en `packages/dominio/filtros.ts` con un tercer parámetro.
10. **Ordenar por coste o por nombre.** En `ListaHeroes.tsx`: `[...visibles].sort((a, b) => a.coste - b.coste)` (nunca `sort` directo sobre el estado: muta el array).
11. **Mostrar el poder del héroe en la tarjeta.** En `TarjetaHeroe.tsx`: `<p>{heroe.poder}</p>` (ya viene de la API y está en el tipo `Heroe`).
12. **Mostrar solo héroes de un rol por defecto.** Valor inicial de `rol` en `ListaHeroes.tsx`.
13. **Cambiar el tamaño de página del catálogo.** La API devuelve 6 por página; `catalogoCliente.ts` recorre las páginas con `next`. Explica por qué no se cambia en el cliente.
14. **Añadir un botón «Limpiar filtros».** Llama a `window.history.replaceState(null, "", "?")`.

### Pantallas y rutas

15. **Crear una ruta nueva `/misiones/[id]`.** Copia `app/heroes/[id]/page.tsx`, usa `cargarCatalogo()` y busca la misión por id; `notFound()` si no existe.
16. **Cambiar el título del sitio o los textos de los botones.** `app/layout.tsx` (`metadata`), `Cabecera.tsx`, `TarjetaHeroe.tsx`. Si cambias «Reclutar», actualiza `tests/e2e/recorrido.spec.ts` (objeto `textos`).
17. **Añadir «Duplicar equipo» en Mis equipos.** En `MisEquipos.tsx`, botón que llame `operar(() => crearEquipo(token, { nombre: equipo.nombre + " copia", integrantes: equipo.integrantes }), "Equipo duplicado")`. Import desde `lib/operaciones`.
18. **Pedir confirmación antes de «Salir».** Reutiliza `DialogoConfirmar` en `Cabecera.tsx`.
19. **Mostrar la potencia en las tarjetas de misión.** `app/page.tsx` ya muestra el objetivo; añade el cálculo con `resumirEquipo`.
20. **Hacer `/informacion` dinámica o estática.** Estática (SSG) por defecto. Añade `export const dynamic = "force-dynamic"` para SSR. Explica qué cambia en el HTML y en la caché.

### Estilos y tokens

21. **Cambiar el color de acento.** Un solo lugar: `packages/estilos/primitivos.css` (`--nexo-lima-300` y `--nexo-lima-200`). Si el contraste falla, `npm test` lo avisa (`tests/contraste.test.ts`).
22. **Cambiar el tema de formación (de dorado a otro).** `packages/estilos/semanticos.css`, regla `.tema-formacion`: apunta `--color-acento` a otro primitivo.
23. **Agrandar el texto o el espaciado.** `packages/estilos/escalas.css` (`--texto-base`, `--espacio-*`); todo usa `rem`, así que escala junto.
24. **Redondear más las tarjetas.** `--radio-lg` en `escalas.css`.
25. **Cambiar el punto de quiebre móvil.** `apps/web/app/app.css`, `@media (max-width: 900px)`.
26. **Desactivar animaciones.** Ya respeta `prefers-reduced-motion` en `base.css`; muéstralo activando «reducir movimiento» en el sistema.

### Sesión, API y errores

27. **Manejar el 429 (demasiadas peticiones).** Ya hay texto en `errores.ts`; para leer `Retry-After` hay que guardar el header en el error dentro de `operaciones.ts`.
28. **Cambiar la URL de la API.** Variable `NEXT_PUBLIC_NEXO_API` (en `.env.local` y en Vercel → Settings → Environment Variables). Hay que volver a desplegar: las variables `NEXT_PUBLIC_` se fijan al construir.
29. **Mantener la sesión al recargar.** Rompe la regla de la API docente (token solo en memoria). Si te lo piden: guardar `sesion` en `sessionStorage` dentro de `context/sesion.tsx`, y explica el riesgo (XSS puede leerlo).
30. **Mostrar el error 409 con un mensaje propio.** `errores.ts`, entrada `409` de `TEXTOS`.
31. **Probar un 403 a mano.** Ingresa con la cuenta operadora y envía el formulario de `/coordinacion`.

### Pruebas, CI y despliegue

32. **Añadir una prueba unitaria.** Copia un `it` de `tests/dominio.test.ts`, cambia el caso y ejecuta `npm test`.
33. **Hacer fallar el CI a propósito.** Rompe una prueba, sube la rama y mira la ejecución roja en la pestaña Actions; revierte y comprueba la verde.
34. **Hacer rollback.** Vercel → proyecto → Overview → Instant Rollback → versión anterior → Confirm. Para deshacerlo: Manage → Confirm.
35. **Explicar un commit o una rama.** Tienes ramas `paso-NN-…` y `app-…` fusionadas con `--no-ff`; muestra `git log --oneline --graph`.

## 4. Preguntas conceptuales probables

- **¿Por qué la sesión no se guarda en `localStorage`?** La API docente lo pide; un token en `localStorage` lo puede robar un script (XSS). El costo: al recargar hay que ingresar de nuevo y por eso la navegación usa `Link`.
- **¿SSG, SSR, RSC y CSR en tu app?** SSG: `/informacion`. SSR: `/catalogo`, `/`, `/formacion/[id]`. RSC: esas páginas son componentes de servidor que pasan datos a componentes cliente. CSR: el planificador y `/equipos`.
- **¿Qué se hidrata?** Solo los componentes con `"use client"`; el HTML del catálogo ya trae los héroes.
- **¿Por qué `Link` y no `<a>`?** `<a>` recarga la página y borra la sesión en memoria; `Link` navega en el cliente.
- **¿Qué hace `useReducer` aquí y por qué sin mutar?** `equipoReducer` devuelve un array nuevo; React compara referencias.
- **¿Por qué validar con Zod si hay tipos?** Los tipos desaparecen al ejecutar; la respuesta de la API es externa.
- **¿Por qué el frontend valida si la API ya valida?** Para dar errores rápidos y por campo; el servidor es la autoridad.
- **¿Qué es un token semántico?** `--color-acento` dice para qué sirve; el primitivo `--nexo-lima-300` dice qué color es. Así el tema dorado cambia tres variables.
- **¿WASM fue más rápido?** No: en 5 millones de llamadas JS tardó 9,6 ms y WASM 53,5 ms, porque la operación es mínima y se paga el cruce JS-WASM. Hay respaldo en JS si el binario falla.
- **¿Signals o React?** Signals recalcula solo lo derivado sin `useEffect`; React vuelve a ejecutar el componente. Conviene signals con mucho estado derivado que cambia a menudo.
- **¿Qué hace el CI?** `npm ci`, lint, tipos, pruebas y build; si un paso falla, los siguientes no corren.
- **¿Por qué un solo lockfile?** Mezclar lockfiles instala árboles distintos.
- **¿Qué devuelve una respuesta 204?** Nada: no se llama a `response.json()`.
- **¿GraphQL con HTTP 200 y errores?** Hay que revisar `errors` aunque el status sea 200 (`consultas.ts`).

## 5. Puntos débiles: dilos tú primero

- **Uso de IA:** buena parte del código se generó con Claude; está declarado en `docs/ia.md`. Debes poder explicar cada archivo.
- **Rendimiento del catálogo:** Lighthouse dio LCP de unos 18,7 s en `/catalogo` (3 ejecuciones) porque los retratos son un solo PNG de 3,2 MB de la API docente que se carga por CSS sin optimizar. La portada sí pasa (rendimiento 86 a 99, LCP de unos 2 s). Mejora posible: servir recortes optimizados con `next/image`.
- **Pendientes en `docs/evidencias.md`:** demo de cinco minutos y feedback con una mejora posterior.
- **Historial:** los commits están todos en el mismo día.
