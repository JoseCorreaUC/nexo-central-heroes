# Evidencias de NEXO

Rutas relativas a `apps/web` cuando no indican otra carpeta. Las explicaciones son un borrador asistido por IA (ver `ia.md`). «Pendiente» marca lo que aún no está comprobado.

## Módulo 3 · Gestores de paquetes

Requisito: un gestor, un lockfile e instalación reproducible
Archivo y símbolo: `docs/instalacion.md`, `package-lock.json`
Prueba o captura: CI ejecuta `npm ci` en verde
Qué aprendí: npm viene con Node; mezclar lockfiles produce árboles distintos.
Pendiente: —

## Módulo 4 · Primer proyecto React y Vite

Requisito: laboratorio que consume el catálogo y comparte tipos
Archivo y símbolo: `labs/vite/src/App.tsx` → `App`; `TarjetaHeroe.tsx`
Prueba o captura: `npm run build`
Qué aprendí: Vite genera estáticos en `dist`; Next además renderiza en servidor. Ambos comparten `packages/dominio`.
Pendiente: —

## Módulo 3 · TypeScript profundizado

Requisito: strict, unión discriminada, genérico, type guard y validación en ejecución
Archivo y símbolo: `packages/dominio/estado.ts` → `EstadoCarga<T>`; `esquemas.ts` → `validarHeroes`; `apps/web/lib/respuestaEquipo.ts` → `esEquipo`
Prueba o captura: `npm run typecheck`; taller paso 21
Qué aprendí: Los tipos desaparecen al ejecutar: la respuesta externa se valida aparte.
Pendiente: —

## Módulo 3 · Funciones flecha y anónimas

Requisito: callbacks y una decisión sobre cierre léxico
Archivo y símbolo: `packages/dominio/filtrar.ts` → `filtrarHeroes`
Prueba o captura: `tests/e2e/publico.spec.ts` (filtro)
Qué aprendí: La flecha dentro de `filter` recuerda `buscado` por cierre léxico, así se normaliza una sola vez.
Pendiente: —

## Módulo 3 · Recorrer arrays y objetos

Requisito: map, filter, find, some/every y reduce
Archivo y símbolo: `packages/dominio/resumir.ts`, `reglas.ts`; `app/heroes/[id]/page.tsx` → `Object.entries`
Prueba o captura: `tests/equipo.test.ts`
Qué aprendí: La potencia se redondea después de sumar; las estadísticas se recorren sin repetir marcado.
Pendiente: —

## Módulo 3 · Spread y rest

Requisito: actualizar sin mutar y agregar con rest
Archivo y símbolo: `packages/dominio/reclutar.ts` → `reclutar`, `sumarCreditos`
Prueba o captura: `tests/equipo.test.ts` → «no muta» con `Object.freeze`
Qué aprendí: Devolver un array nuevo permite que React detecte el cambio.
Pendiente: —

## Módulo 3 · JavaScript moderno

Requisito: módulos ES, destructuring, `?.`, `??` e import dinámico
Archivo y símbolo: `packages/dominio/etiqueta.ts`; `components/PanelEquipo.tsx` → `importar`
Prueba o captura: Taller paso 7
Qué aprendí: `??` conserva 0 y cadena vacía; el import dinámico descarga el validador solo si se usa.
Pendiente: —

## Módulo 3 · Funciones síncronas y asíncronas

Requisito: puntuación síncrona, Promise.all, AbortController y reintento
Archivo y símbolo: `packages/dominio/cargar.ts`; `components/MisEquipos.tsx` → `consultar`; `FormularioMision.tsx`
Prueba o captura: Taller paso 8
Qué aprendí: La limpieza del efecto aborta la petición al salir.
Pendiente: Capturar en Network una petición cancelada.

## Módulo 4 · Hooks desde cero

Requisito: estado, efectos con limpieza, useReducer, Context y hook propio
Archivo y símbolo: `labs/vite/src/useCatalogo.ts`; `hooks/useMotorPotencia.ts`; `context/equipo.tsx`
Prueba o captura: `npm run build`
Qué aprendí: `useMemo` en los contextos evita renderizar consumidores si el valor no cambia.
Pendiente: Medir la memoización con React Profiler.

## Módulo 5 · Gestión de estado global

Requisito: Context + reducer y separación de estados
Archivo y símbolo: `packages/dominio/equipoReducer.ts`; `context/equipo.tsx`, `sesion.tsx`
Prueba o captura: `tests/equipo.test.ts`
Qué aprendí: El Context guarda IDs; los datos del héroe vienen del catálogo.
Pendiente: —

## Módulo 5 · Formatos de intercambio

Requisito: JSON, URLSearchParams y FormData
Archivo y símbolo: `packages/dominio/filtros.ts`; `lib/formulario.ts` → `leerFormulario`; `components/EditarEquipo.tsx`
Prueba o captura: `publico.spec.ts` comprueba la URL
Qué aprendí: URLSearchParams codifica ñ y `&`; FormData entrega texto y hay que convertirlo.
Pendiente: —

## Módulo 4 · Componentes UI modernos

Requisito: tokens, componentes reutilizables, teclado, foco y diseño adaptable
Archivo y símbolo: `packages/estilos/*`; `TarjetaHeroe.module.css`; `Briefing.tsx`
Prueba o captura: `tests/contraste.test.ts`
Qué aprendí: El `<dialog>` nativo atrapa el foco y cierra con Escape. El tema dorado solo cambia variables.
Pendiente: Capturas a 360, 768 y 1440 px.

## Módulo 3 · Tooling y flujo de desarrollo

Requisito: lint, formato, alias, scripts, variables y PR revisado
Archivo y símbolo: `eslint.config.js`, `.prettierrc.json`, `.env.example`, `apps/web/tsconfig.json` (`@/*`)
Prueba o captura: CI en verde
Qué aprendí: Cada script falla con código distinto de cero y eso bloquea CI.
Pendiente: Revisar y fusionar el [PR 1](https://github.com/JoseCorreaUC/nexo-central-heroes/pull/1).

## Módulo 3 · Testing frontend

Requisito: reglas, componentes y E2E con caso negativo de autorización
Archivo y símbolo: `tests/*.test.ts`, `tests/e2e/publico.spec.ts`, `recorrido.spec.ts`
Prueba o captura: `npm test`; 4 pruebas E2E públicas en verde (incluye 401)
Qué aprendí: Las unitarias cubren reglas; E2E cubre la integración.
Pendiente: Ejecutar `recorrido.spec.ts` con cuenta propia. Pruebas de componentes en el PR.

## Módulo 4 · Meta-frameworks

Requisito: Next.js con rutas, layout, error y loading
Archivo y símbolo: `apps/web/app/*`; `components/EnlaceHeroe.tsx` → `rutaHeroe`
Prueba o captura: `npm run build` lista las rutas
Qué aprendí: Comparación con Astro en `docs/decisiones.md`.
Pendiente: —

## Módulo 4 · Arquitecturas de rendering

Requisito: SSG, SSR, RSC y CSR
Archivo y símbolo: `app/informacion` (SSG); `app/catalogo` (SSR); `lib/catalogoServidor.ts`; `PanelEquipo.tsx` (CSR)
Prueba o captura: Salida de build: `○ /informacion`, `ƒ /catalogo`
Qué aprendí: El HTML de `/catalogo` ya trae héroes; solo los componentes cliente se hidratan.
Pendiente: —

## Módulo 5 · Servicios web

Requisito: obtenerHeroes, obtenerHeroe y crearEquipo
Archivo y símbolo: `lib/servicios.ts`; usados en `catalogoCliente.ts`, `heroes/[id]`, `PanelEquipo.tsx`
Prueba o captura: Taller paso 17; `/heroes/999` muestra no encontrado
Qué aprendí: Un fallo de red no tiene status; un HTTP fallido sí.
Pendiente: Probar en la app con una cuenta propia.

## Módulo 5 · REST API

Requisito: CRUD de equipos y asignaciones y manejo de errores
Archivo y símbolo: `lib/operaciones.ts`; `components/MisEquipos.tsx`; `lib/errores.ts`
Prueba o captura: Taller paso 18
Qué aprendí: 204 no tiene cuerpo; tras escribir se vuelve a consultar.
Pendiente: Probar en la app con una cuenta propia.

## Módulo 5 · Autenticación y autorización

Requisito: registro, login, me y logout
Archivo y símbolo: `lib/autenticacion.ts`; `context/sesion.tsx`; `FormularioAcceso.tsx`
Prueba o captura: Taller paso 19; E2E del 401
Qué aprendí: El token vive en memoria; un 401 limpia la sesión.
Pendiente: Probar en la app con una cuenta propia.

## Módulo 5 · Formularios complejos

Requisito: React Hook Form + Zod con campos dinámicos
Archivo y símbolo: `components/PanelEquipo.tsx` (`useFieldArray`), `FormularioMision.tsx`; `lib/formulario.ts`
Prueba o captura: Taller paso 20
Qué aprendí: El resolver de Zod entrega errores por campo.
Pendiente: Probar en la app con una cuenta propia.

## Módulo 5 · APIs type-safe

Requisito: cliente tipado y validación de respuestas
Archivo y símbolo: `lib/tipos.ts`, `respuestaEquipo.ts` → `interpretarEquipo`
Prueba o captura: Taller paso 21
Qué aprendí: Resultado discriminado `{ok}` en vez de `as`.
Pendiente: Mostrar una entrada rechazada por la API.

## Módulo 5 · GraphQL

Requisito: consulta de misión y mutación de asignación
Archivo y símbolo: `lib/consultas.ts`; `Briefing.tsx`; `PanelEquipo.tsx`
Prueba o captura: Briefing probado en navegador: muestra lugar y héroes
Qué aprendí: GraphQL puede responder 200 con `errors`.
Pendiente: Probar la mutación con sesión.

## Módulo 4 · Reactividad y signals

Requisito: laboratorio con valores derivados y comparación
Archivo y símbolo: `labs/signals/src/presupuesto.ts` → `crearPresupuesto`; `App.tsx`
Prueba o captura: Taller paso 23
Qué aprendí: `computed` se recalcula solo; con useState se deriva en cada render.
Pendiente: Anotar los renders que muestra el botón del laboratorio.

## Módulo 6 · WebAssembly

Requisito: misma fórmula, paridad, fallback y medición
Archivo y símbolo: `wasm/potencia.wat`; `packages/dominio/potencia.ts` → `cargarMedia`
Prueba o captura: `tests/dominio.test.ts`; `node scripts/medirPotencia.mjs`: 5 millones de llamadas, JS 9,6 ms, WASM 53,5 ms; carga 0,6 ms y 57 bytes
Qué aprendí: WASM no fue más rápido: la operación es tan pequeña que pesa el cruce entre JS y WASM.
Pendiente: Comprobar en el navegador el fallback bloqueando `potencia.wasm`.

## Módulo 6 · Performance web

Requisito: LCP, INP, CLS, antes/después, lazy loading, imágenes y bundle
Archivo y símbolo: `app/page.tsx` (`next/image`); `lib/cacheCatalogo.ts`
Prueba o captura: `tests/dominio.test.ts` (una sola carga simultánea)
Qué aprendí: La caché comparte la petición pendiente y no guarda fallos.
Pendiente: Lighthouse tres veces antes y después, y análisis del bundle.

## Módulo 6 · Desarrollo asistido por IA

Requisito: tres usos y una sugerencia rechazada
Archivo y símbolo: `docs/ia.md`; `packages/dominio/normalizarIds.ts`
Prueba o captura: `tests/dominio.test.ts`
Qué aprendí: `map(Number)` no valida tipos.
Pendiente: Completar mi revisión humana en `docs/ia.md`.

## Módulo 6 · CI/CD y DevOps

Requisito: pipeline, un fallo que bloquee y una ejecución verde
Archivo y símbolo: `.github/workflows/ci.yml`
Prueba o captura: [ejecución roja](https://github.com/JoseCorreaUC/nexo-central-heroes/actions/runs/48162970875) y [verde](https://github.com/JoseCorreaUC/nexo-central-heroes/actions/runs/48163133369) del [PR 1](https://github.com/JoseCorreaUC/nexo-central-heroes/pull/1)
Qué aprendí: Si un paso falla, los siguientes no se ejecutan.
Pendiente: Hacer que el despliegue dependa de los checks (Vercel despliega cada push a main).

## Módulo 6 · Despliegue en producción

Requisito: HTTPS, variable por entorno, prueba de humo y rollback
Archivo y símbolo: `scripts/comprobarPublicacion.ts`, `verificar.ts`; `docs/despliegue.md`
Prueba o captura: https://nexo-central-heroes.vercel.app; `verificar.ts` devuelve `lista: true` y 4 pruebas E2E pasan contra producción
Qué aprendí: La variable `NEXT_PUBLIC_` se fija al construir.
Pendiente: Probar inicio de sesión y guardado en producción. Rollback ensayado (ver `docs/despliegue.md`).

## Módulo 6 · Profesionalización frontend

Requisito: README, decisiones, commits, PR, licencia, incidencias y demo
Archivo y símbolo: `README.md`, `docs/decisiones.md`; `packages/dominio/revisarEntrega.ts`
Prueba o captura: Historial de commits y ramas en GitHub
Qué aprendí: Una ruta escrita no demuestra que la prueba pase.
Pendiente: PR revisado, feedback con una mejora y demo de cinco minutos.
