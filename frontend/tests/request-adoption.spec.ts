import { test, expect } from "@playwright/test";

test('Usuario puede pedir adoptar una mascota', async ({ page }) => {
  await page.goto('/login');

  // Usuario REAL del sistema
  await page.fill('input[placeholder="Email"]', 'nikol@gmail.com');
  await page.fill('input[placeholder="Contraseña"]', '123456');

  await page.click('button:has-text("Entrar")');

  await page.waitForURL("**/");

  await page.waitForSelector('button:has-text("Quiero adoptar")');

  await page.click('button:has-text("Quiero adoptar")');

  // Confirmamos que la página sigue viva y no redirigió por error
  await expect(page).toHaveURL("http://localhost:5173/");
});
