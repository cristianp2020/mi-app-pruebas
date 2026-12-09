import { test, expect } from '@playwright/test';

test('debe permitir agregar una tarea a la lista', async ({ page }) => {
  // 1. Abrir la app
  await page.goto('http://localhost:3000');

  // 2. Escribir una tarea y hacer clic
  await page.fill('#nueva-tarea', 'Comprar leche');
  await page.click('#btn-agregar');

  // 3. Comprobar que la tarea apareció en la lista
  const lista = page.locator('#lista');
  await expect(lista).toContainText('Comprar leche');
});