const{test,expect} = require('@playwright/test')

test('Checkbox Validation', async({browser,page}) =>
{
await page.goto("https://formy-project.herokuapp.com/checkbox");
    console.log(await page.title());

    await  page.locator("#checkbox-1").check();
    await expect( page.locator("#checkbox-1")).toBeChecked();
     await  page.locator("#checkbox-1").uncheck();
     expect(await page.locator("#checkbox-1").isChecked()).toBeFalsy();  
}
);

test.only('Blinking Link validation', async({page,browser}) =>
    {

        await page.goto("https://rahulshettyacademy.com/loginpagePractise/")

        const link = page.locator("[href*='summit']");

        await expect(link).toHaveAttribute("class","blinkingText");

    }
);

