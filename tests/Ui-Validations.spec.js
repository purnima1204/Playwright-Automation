const{test,expect} = require('@playwright/test')
test('popup Validation', async({browser,page}) =>
{
await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    console.log(await page.title());
    // await page.goto("https://eventhub.rahulshettyacademy.com/login");
    //console.log(await page.title());
    //await page.goBack();
    //await page.goForward();
    await expect( page.getByPlaceholder("Hide/Show Example")).toBeVisible();
    await page.locator("#hide-textbox").click();
    await expect( page.getByPlaceholder("Hide/Show Example")).toBeHidden();
    // await page.pause();
    page.on('dialog',dialog =>dialog.accept());
    await page.locator("#confirmbtn").click();
   
   await page.locator("#mousehover").hover();
   await page.getByRole('link', { name: 'Top' }).click();


   const framesPage =  page.frameLocator("#courses-iframe");
   //framesPage.getByRole('link',{name:'Learning paths'}).click();
   await framesPage.locator("li a[href='lifetime-access']:visible").click();
   console.log(await page.title()); 

   const textcont = await framesPage.locator(".text h2").textContent();
   console.log(await textcont.split(" ")[0]);
   console.log(await textcont.split(" ")[1]);
  
}
);