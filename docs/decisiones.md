# Decisiones técnicas

## Flujo

Ingresar → explorar y filtrar → ver ficha → formar equipo → elegir misión → validar → guardar y asignar → recargar, ingresar y recuperar → editar o eliminar.

## Arquitectura

- **Next.js frente a Astro:** la app tiene mucha interacción (equipo, formularios, sesión). Next.js permite componentes de servidor para cargar datos y componentes cliente para el planificador en el mismo proyecto. Astro encaja mejor en sitios de contenido con pocas islas.
- **Renderizado:** `/informacion` es estática (SSG); `/`, `/catalogo`, `/heroes/[id]`, `/formacion/[id]` y `/equipos` se renderizan en el servidor; el planificador y los formularios se hidratan en el cliente.
- **Estado:** remoto (API, se vuelve a consultar tras escribir), local (formularios), global (sesión y equipo con Context y reducer) y URL (filtros).
- **Sesión:** token solo en memoria. Por eso la navegación usa `Link` y recargar obliga a ingresar de nuevo.
- **Enlace «Coordinación»:** visible con cualquier sesión para poder demostrar el 403 de un operador. El permiso lo decide la API.
- **Prueba de recorrido:** se cambió `page.goto` por clics en enlaces en dos pasos, porque `goto` recarga la página y borra la sesión en memoria.

## Tokens y diseño

Primitivos → semánticos → componentes. El tema dorado de formación solo redefine tres variables. Diseño de una columna por debajo de 900 px.

## Backlog y criterios de aceptación

| Historia | Criterio | Estado |
| --- | --- | --- |
| Explorar héroes | Filtro por nombre y rol compartible por URL | Probado (`publico.spec.ts`) |
| Formar equipo | 2 a 4 héroes distintos, coste, potencia y roles | Probado (unitarias y navegador) |
| Ingresar | Registro, login, salir y manejo de 401 | Por probar con cuenta propia |
| Guardar operación | Crear, recuperar, editar, eliminar, asignar | Por probar con cuenta propia |
| Coordinar | Publicar misión; operador recibe 403 | Pendiente de cuenta coordinadora |

## Incidencias

| Incidencia | Solución |
| --- | --- |
| El contraste aceptaba `#fff` y el taller exige `#rrggbb` | Se restringió la expresión regular |
| `page.goto` perdía la sesión en la prueba de recorrido | Navegación con enlaces |
| El borde `#304243` sobre el fondo solo da 1.71 de contraste | Los campos usan `--color-borde-fuerte` |
