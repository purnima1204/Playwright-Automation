const{test,expect} = require('@playwright/test')

test.only('Locators in Playwright', async ({browser,page}) =>
{

    const userName = page.locator("#username");
    const password = page.locator("input#password");
    const signIn = page.locator("#signInBtn");

    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    console.log(await page.title()); //LoginPage Practise | Rahul Shetty Academy
    await userName.fill("rahulshettyacademy")  // type
    await password.fill("Learning@830$3mK2)")
    await signIn.click();
    console.log(await page.locator("[style*='block']").textContent());
    //Incorrect username/password.
    await expect (page.locator("[style*='block']")).toContainText('Incorrect');
} );
