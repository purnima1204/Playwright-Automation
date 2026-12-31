const{test,expect} = require('@playwright/test')

test.only('ChildWindowHandling Validation', async({browser}) =>
{
    const context = await browser.newContext();
    const page = await context.newPage();

    const userName = page.locator("#username");
    const password = page.locator("input#password");
    const signIn = page.locator("#signInBtn");

 await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
 console.log(await page.title());
 const blinkingLink = page.locator("[href*='documents-request']");
const [newPage] = await Promise.all(
    [
 context.waitForEvent('page'),  
 await blinkingLink.click(),
])

  const text = await newPage.locator(".red").textContent();
  const arraytext = text.split("@");
  const domain = arraytext[1].split(" ")[0];
   console.log(domain);

  await page.locator("#username").fill(domain);
  await page.pause();
//  console.log(await page.locator("#username").textContent());
console.log(await page.locator("#username").inputValue());
  
  
}
);