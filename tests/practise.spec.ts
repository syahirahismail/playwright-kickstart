import {test, expect} from '@playwright/test';
// Lambatkan setiap tindakan sebanyak 1 saat, dan buka pelayar yang kelihatan
test.use({
  headless: false,
  launchOptions: { slowMo: 1000 },
});

test ('day 1: valid login reaches the secure area', async ({page}) => {
  await page.goto('https://the-internet.herokuapp.com/login');

    await page.getByLabel('Username').fill('tomsmith');
    await page.getByLabel('Password').fill('SuperSecretPassword!');
    await page.getByRole('button', {name: 'Login'}).click();
    await expect(page.getByRole('heading', {name: 'Secure Area', exact: true})).toBeVisible();
    await page.locator('a.button.secondary.radius[href="/logout"]').click();
});