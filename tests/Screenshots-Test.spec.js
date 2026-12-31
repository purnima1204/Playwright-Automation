const { test,expect } = require('@playwright/test');
test.only('Screenshot test', async ({ page }) => {
 
    await page.goto("https://rahulshettyacademy.com/client");
    await page.locator("#userEmail").fill("automation9@gmail.com");
    await page.locator("#userPassword").screenshot({path:'Element-screenshot.png'}); // element level
    await page.locator("#userPassword").fill("Test@123");
    await page.locator("[value='Login']").click(); 
   // await page.waitForLoadState('networkidle');
  //  await page.screenshot({path:'screenshot.png'}); - full page
});

test('Visual testing', async ({ page }) => {
 
    await page.goto("https://digitalclock.live/");
    await page.waitForLoadState('networkidle');
    expect(await page.screenshot()).toMatchSnapshot('Visual-Test.png')
});