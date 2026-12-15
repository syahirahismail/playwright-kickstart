import {test, expect} from '@playwright/test';
// Lambatkan setiap tindakan sebanyak 1 saat, dan buka pelayar yang kelihatan
test.use({
  headless: false,
  launchOptions: { slowMo: 1000 },
});

test ('day 2: test checkboxes', async ({page}) => {
  await page.goto('https://the-internet.herokuapp.com/checkboxes');

  await expect(page.locator('h3')).toHaveText('Checkboxes');
  const checkbox1 = page.locator('#checkboxes input').first();
  await checkbox1.check();
  await expect(checkbox1).toBeChecked();
});