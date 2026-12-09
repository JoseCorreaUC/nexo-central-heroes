import { test } from "@playwright/test";

// Genera las capturas de docs/capturas. Solo se ejecuta con CAPTURAS=1
test.skip(!process.env.CAPTURAS, "Define CAPTURAS=1 para generar las capturas");

for (const [nombre, ancho, alto] of [
  ["360", 360, 800],
  ["768", 768, 1024],
  ["1440", 1440, 900],
] as const) {
  test(`formación a ${nombre} px`, async ({ page }) => {
    await page.setViewportSize({ width: ancho, height: alto });
    await page.goto("/formacion/1");
    await page.getByRole("button", { name: "Reclutar" }).first().waitFor();
    await page.screenshot({ path: `docs/capturas/formacion-${nombre}.png`, fullPage: true });
    const desborde = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
    if (desborde) throw new Error(`Desborde horizontal a ${nombre} px`);
  });
}

test("expediente inexistente (404)", async ({ page }) => {
  await page.goto("/heroes/999");
  await page.getByRole("heading", { name: "Expediente no encontrado" }).waitFor();
  await page.screenshot({ path: "docs/capturas/404-expediente.png" });
});

test("navegación con teclado: el foco es visible", async ({ page }) => {
  await page.goto("/catalogo");
  for (let i = 0; i < 6; i++) await page.keyboard.press("Tab");
  await page.screenshot({ path: "docs/capturas/foco-teclado.png" });
});
