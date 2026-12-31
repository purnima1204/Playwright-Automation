const{test,expect} = require('@playwright/test');
const { TIMEOUT } = require('node:dns');
const { config } = require('node:process');

test('PlaywrightLocatorsPlay', async({page,browser}) =>
{
    test.setTimeout(60000);
   const slowExpect = expect.configure({timeout:9000});
   page.setDefaultTimeout(9000);
    await page.goto("https://rahulshettyacademy.com/angularpractice/");
    await page.getByLabel("Check me out if you Love IceCreams!").click();
    await page.getByLabel("Student").check();
    await page.getByLabel("Gender").selectOption("Male");
    await page.getByPlaceholder("Password").fill("rahul");
    await page.getByRole("button",{name:'submit'}).click();

    await page.getByText("Success! The Form has been submitted successfully!.").isVisible();
    await page.getByRole("link",{name:'Shop'}).click({timeout:5000});

    await expect (page.locator(".my-4").first()).toHaveText("Shop")
    //locator chaining
    await page.locator("app-card").filter({hasText: 'iphone X'}).getByRole("button").click();

    await slowExpect(page.getByText("Success! The Form has been submitted successfully!.")).toBeVisible({timeout: 10_000});
});


test.only('Playwright Locators',async({page,browser}) =>
{
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");

    await page.getByPlaceholder("automation9@gmail.com").fill("Rahul");
    await page.getByPlaceholder("enter your passsword").fill("Test@123");
    await page.getByRole("button",{name:'login'}).click();
    await page.waitForLoadState("networkidle");
    
});