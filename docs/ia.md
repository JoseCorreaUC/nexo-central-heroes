# Registro de uso de IA

**Alcance real:** Claude (Claude Code, de Anthropic) generó, a petición mía, la mayor parte del código, las pruebas, la configuración y los borradores de esta documentación, e ingresó los archivos en el comprobador del taller. No se enviaron contraseñas ni tokens.

## Uso 1 · Corregir una propuesta insegura

- **Petición:** implementar `normalizarIds` analizando la propuesta del taller.
- **Fragmento sugerido (rechazado):** `valor.map(Number).filter(Boolean)`.
- **Motivo del rechazo:** convierte `"2"` y `true` en números, admite negativos y decimales, conserva duplicados y falla si `valor` no es un array.
- **Corrección:** `packages/dominio/normalizarIds.ts`.
- **Prueba:** `tests/dominio.test.ts` → «no convierte tipos…».
- **Mi revisión:** _pendiente: escribir con mis palabras qué comprobé._

## Uso 2 · Contraste de colores

- **Petición:** implementar `luminancia`, `contraste` y `cumpleAA` según WCAG.
- **Fragmento recibido:** aceptaba también `#rgb` con `/^#([0-9a-f]{3}|[0-9a-f]{6})$/i`.
- **Revisión:** el comprobador exigía rechazar `#fff`; se cambió a `/^#[0-9a-f]{6}$/i`.
- **Prueba:** `tests/contraste.test.ts`.
- **Mi revisión:** _pendiente._

## Uso 3 · Caché del catálogo

- **Petición:** reutilizar la petición pendiente, no guardar fallos y permitir invalidar.
- **Fragmento recibido:** `if (guardada === peticion) guardada = null;` dentro del `catch`.
- **Prueba:** `tests/dominio.test.ts` → «caché del catálogo».
- **Mi revisión:** _pendiente._
