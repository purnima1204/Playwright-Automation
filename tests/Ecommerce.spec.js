const{test,expect} = require('@playwright/test')

test.only('E-commerce App', async ({browser,page}) =>
{

    const email = page.locator("#email");
    const pwd = page.locator("#password");
    const loginBtn = page.locator("#loginBtn");
    const mensShopNowBtn = page.locator("//*[@title='Shop Men Fashion']");
    const productTitles = page.locator(".h6");

    await page.goto("https://shop.qaautomationlabs.com/");
    console.log(await page.title());
       
    await email.fill("")
    await email.fill("demo@demo.com")
    await pwd.fill("demo")
    await loginBtn.click();
   
    await mensShopNowBtn.click();
    console.log( await page.title());

    await expect(page).toHaveTitle("Men's Wear — E-commerce Demo for UI Automation Practice | QA Automation Labs");
    console.log(productTitles.nth(0).textContent());

   // await page.waitForLoadState('networkidle') behaving flaky
    await productTitles.waitFor();
    //await productTitles.first().waitFor();
    const allTitles = await productTitles.allTextContents();
    console.log(allTitles);
 
});