import { test, expect } from "@playwright/test";

test('Usuario puede publicar una mascota', async ({ page }) => {
  // Login primero
  await page.goto('/login');
  await page.fill('input[placeholder="Email"]', 'macarenadaiana.leiva@gmail.com');
  await page.fill('input[placeholder="Contraseña"]', 'admin123'); // tu pass real
  await page.click('button:has-text("Entrar")');

  // Espera navbar
  await page.waitForSelector('button:has-text("Publicar")');
  await page.click('button:has-text("Publicar")');

  // Espera formulario
  await page.waitForSelector('input[placeholder="Nombre"]');

  await page.fill('input[placeholder="Nombre"]', "Firulais");
  await page.selectOption('select', 'perro');
  await page.fill('textarea[placeholder="Descripción"]', "Mascota hermosa");
  await page.fill('input[placeholder="URL imagen"]', "https://cdn2.thedogapi.com/images/BJa4kxc4X.jpg");

  await page.click('button:has-text("Publicar")');

 await expect(page.url()).toContain("/new-pet");

});
