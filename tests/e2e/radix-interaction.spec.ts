import { expect, test } from "@playwright/test";

test("select do despacho mantém foco, teclado e navegação após fechar", async ({ page }) => {
  await page.goto("/despacho-express");
  const select = page.getByRole("combobox");
  await select.focus();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("listbox")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("listbox")).toBeHidden();
  await expect(select).toBeFocused();
  await select.click();
  await page.getByRole("option", {name: "PDDE QUALIDADE", exact: true}).click();
  await expect(select).toHaveText(/PDDE QUALIDADE/);
  await page.getByLabel("Unidade Escolar").fill("Escola Simulada");
  await expect(page.getByLabel("Unidade Escolar")).toHaveValue("Escola Simulada");
});
