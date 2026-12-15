import {test, expect} from '@playwright/test';
// Lambatkan setiap tindakan sebanyak 1 saat, dan buka pelayar yang kelihatan
test.use({
  headless: false,
  launchOptions: { slowMo: 1000 },
});

test ('day 2: wrong password shows error message', async ({page}) => {
  await page.goto('https://the-internet.herokuapp.com/login');

    await page.getByLabel('Username').fill('tomsmith');
    await page.getByLabel('Password').fill('wrongpassword');
    await page.getByRole('button', {name: 'Login'}).click();
    await expect (page.locator('#flash')).toContainText('Your password is invalid!');

});