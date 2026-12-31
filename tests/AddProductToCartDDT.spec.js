const{test,expect} = require('@playwright/test')
const dataSet = JSON.parse(JSON.stringify(require("../utils/order-TestData.json")));

test.only('Adding the Products to cart', async({page,browser}) =>
{
    const mail = "automation9@gmail.com";
    const email = page.locator("#userEmail");
    const password = page.locator("#userPassword");
    const logIn = page.locator("#login");
    const productTitles = page.locator(".card-body");
    const productName = "iphone 13 pro";
    const AddToCart = page.locator(".btn.w-10.rounded");

    const orderList = page.locator(".table-bordered tr");

await page.goto("https://rahulshettyacademy.com/client/");
console.log(await page.title());

await email.fill(dataSet.username);
await password.fill(dataSet.password);
await logIn.click();
await page.waitForLoadState("networkidle");
await page.locator(".card-body b").first().waitFor();
const titles = await page.locator(".card-body b").allTextContents();
console.log(titles);

console.log(await productTitles.count());

const count = await productTitles.count();

for(let i = 0 ; i<count;i++){

   if(await productTitles.nth(i).locator("b").textContent() === productName)
   {
            await productTitles.nth(i).locator("text =  Add To Cart").click();
            break;
   }
}

//await page.pause();

await page.locator('[routerlink*="/dashboard/cart"]').click();

//await page.locator("div li").waitFor();
await page.locator("div li").first().waitFor();
const bool = await page.locator("h3:has-text('iphone 13 pro')").isVisible();
expect(bool).toBeTruthy();

await page.locator("text=Checkout").click();

await page.locator("//*[@placeholder='Select Country']").pressSequentially("ind");

const dropdownOptions = await page.locator(".ta-results");
await dropdownOptions.waitFor();
 const dropdownOptionsCount = await dropdownOptions.locator("button").count();

 for(let i=0; i<dropdownOptionsCount;i++){
   const  text = await dropdownOptions.locator("button").nth(i).textContent();

    if(text === " India"){
      await dropdownOptions.locator("button").nth(i).click();
        break;
    }
 }

 //await page.pause();

 expect ( page.locator(".user__name label")).toHaveText(mail);
 await page.locator(".action__submit").click();

 await expect (page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");

 const orderId = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
 console.log(orderId);
 //check order id is present in orders list
 await page.locator("button[routerlink*='myorders']").click();
   await page.locator("tbody").waitFor();
   const rows = await page.locator("tbody tr");

  for (let i = 0; i < await rows.count(); ++i) {
      const rowOrderId = await rows.nth(i).locator("th").textContent();
      if (orderId.includes(rowOrderId)) {
         await rows.nth(i).locator("button").first().click();
         break;
      }
   }
   const orderIdDetails = await page.locator(".col-text").textContent();
   expect(orderId.includes(orderIdDetails)).toBeTruthy();
});