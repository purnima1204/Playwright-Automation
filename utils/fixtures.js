const base = require('@playwright/test');
const {request} = require('@playwright/test');
 
const loginPayLoad = { userEmail: 'automation9@gmail.com', userPassword: 'Test@123' };
const orderPayLoad = {
  orders: [{ country: 'India', productOrderedId: '6960eac0c941646b7a8b3e68' }]};
 
exports.customtest = base.test.extend({

  authenticatedPage: async ({ browser }, use) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto('https://rahulshettyacademy.com/client');
    await page.locator('#userEmail').fill('automation9@gmail.com');
    await page.locator('#userPassword').fill('Test@123');
    await page.locator("[value='Login']").click();
    await page.waitForLoadState('networkidle');
 
    await use(page);
    //clean-up
    //tear down
    //close dbconnections
    await context.close();
  },
 
  createOrder : async({},use)=>
  {
     //Login API
        const apiContext = await request.newContext();
        const loginResponse = await apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",
        {
            data:loginPayLoad
        })//200,201,
        const loginResponseJson = await loginResponse.json();
        const token = loginResponseJson.token;
        console.log(token);
    
        //Create Order API
        const orderResponse = await apiContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order",
        {
            data : orderPayLoad,
            headers:{
                        'Authorization' :token,
                        'Content-Type'  : 'application/json'
                    },
        })
        const orderResponseJson = await orderResponse.json();
        console.log(orderResponseJson);
        const orderId = orderResponseJson.orders[0];
 
        await use({token,orderId});
 
 
 
  },
 
  testDataForOrder : {
 
    productName : 'ADIDAS ORIGINAL',
    userEmail: 'automation9@gmail.com',
    userPassword: 'Test@123' 
 
  }

});