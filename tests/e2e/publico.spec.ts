import { expect, test } from "@playwright/test";

// Recorrido sin credenciales: catálogo, formación, 404 y accesos denegados.
const API = "https://frontend-ucaldas-yanethm.fly.dev/api/nexo/v2";

test("el catálogo filtra y comparte el filtro en la URL", async ({ page }) => {
  await page.goto("/catalogo");
  await page.getByLabel("Buscar por nombre").fill("Cobalto");
  await expect(page.getByRole("article")).toHaveCount(1);
  await expect(page).toHaveURL(/nombre=Cobalto/);
});

test("la formación calcula el equipo y pide sesión para guardar", async ({ page }) => {
  await page.goto("/formacion/1");
  const reclutar = page.getByRole("button", { name: "Reclutar" });
  await reclutar.first().click();
  await reclutar.first().click();
  await expect(page.getByText("2 de 4 héroes")).toBeVisible();
  await expect(page.getByRole("link", { name: "Inicia sesión" })).toBeVisible();
});

test("un expediente inexistente muestra no encontrado", async ({ page }) => {
  await page.goto("/heroes/999");
  await expect(page.getByRole("heading", { name: "Expediente no encontrado" })).toBeVisible();
});

test("sin sesión no se muestran equipos y la API responde 401", async ({ page, request }) => {
  await page.goto("/equipos");
  await expect(page.getByText("para ver tus equipos guardados")).toBeVisible();
  const respuesta = await request.get(`${API}/equipos`);
  expect(respuesta.status()).toBe(401);
});

test("la potencia usa WASM y recurre a JavaScript si el binario falla", async ({ page }) => {
  await page.goto("/formacion/1");
  await expect(page.getByText("(motor wasm)")).toBeVisible();

  await page.route("**/potencia.wasm", (ruta) => ruta.abort());
  await page.goto("/formacion/1");
  await page.getByRole("button", { name: "Reclutar" }).first().click();
  await expect(page.getByText("(motor js)")).toBeVisible();
});
