import { test, expect } from "@playwright/test";

test("Login funciona correctamente", async ({ page }) => {
  await page.goto("http://localhost:5173/login");

  await page.waitForSelector('input[placeholder="Email"]');

  await page.fill('input[placeholder="Email"]', "macarenadaiana.leiva@gmail.com");
  await page.fill('input[placeholder="Contraseña"]', "admin123");

  await page.click('button:has-text("Entrar")');

  await page.waitForURL("http://localhost:5173/");

  expect(page.url()).toBe("http://localhost:5173/");
});
