const{test,expect} = require('@playwright/test')

test('Static Dropdowns', async({browser,page}) =>
{
await page.goto("https://practice.expandtesting.com/dropdown");
    console.log(await page.title());

   // const dropdown = page.locator("#dropdown");
   // await dropdown.selectOption("Option 2");

    const countrydropdown = page.locator("#country");
    await dropdown.selectOption("AR");

    await page.pause();
}
);

test.only( 'Radio Button',async({page,browser}) =>  
{
   await page.goto("https://practice.expandtesting.com/radio-buttons#google_vignette");
   console.log (await page.title());
   
   const radioButtons = page.locator(".form-check-input");

   console.log(await expect(radioButtons.last()).toBeChecked());
    
  
  // await page.pause();

});