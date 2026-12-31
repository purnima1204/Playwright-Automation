const {test,expect} = require('@playwright/test');


test.only('First test with Browser Context' ,async( { browser } ) =>
{
 const context = await browser.newContext()
 const page = await context.newPage();
 await page.goto( "https://www.google.com/ ");
 //get title of the page
 //put assertion

  console.log ( await page.title()); //Google
  await expect(page).toHaveTitle("Google")

} );


test('Page Playwright Test', async({page}) =>
{
    await page.goto("https://www.flipkart.com/");
    await console.log ( await page.title());
    await expect (page).toHaveTitle("Online Shopping Site for Mobiles, Electronics, Furniture, Grocery, Lifestyle, Books & More. Best Offers!")

});
