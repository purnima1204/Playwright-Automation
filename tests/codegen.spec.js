
const { test, expect } = require('@playwright/test');

test.only('AppToLogin', async ({ page,browser }) => {

    await page.goto("https://rahulshettyacademy.com/client/");

    // Login
    await page.getByRole('textbox', { name: 'email@example.com' })
        .fill('automation9@gmail.com');

    await page.getByRole('textbox', { name: 'enter your passsword' })
        .fill('Test@123');

    await page.getByRole('button', { name: 'Login' }).click();

});