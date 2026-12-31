
const { test, expect, request } = require('@playwright/test');

const LoginPayLoad = {
    userEmail: "automation9@gmail.com",
    userPassword: "Test@123"
};

const orderPayLoad = {
    orders: [{
        country: "Cuba",
        productOrderedId: "6960eac0c941646b7a8b3e68"
    }]
};

let token;
let orderId;

test.beforeAll(async () => {

    const apiContext = await request.newContext();

    // STEP 1: Login through API
    const LoginResponse = await apiContext.post(
        "https://rahulshettyacademy.com/api/ecom/auth/login",
        {
            data: LoginPayLoad
        }
    );

    expect(LoginResponse.ok()).toBeTruthy();

    const LoginResponseJson = await LoginResponse.json();

    token = LoginResponseJson.token;

    console.log("Extracted Token:", token);

    // STEP 2: Create order through API
    const orderResponse = await apiContext.post(
        "https://rahulshettyacademy.com/api/ecom/order/create-order",
        {
            data: orderPayLoad,
            headers: {
                'Authorization': token,
                'content-type': 'application/json'
            }
        }
    );

    expect(orderResponse.ok()).toBeTruthy();

    const orderResponseJson = await orderResponse.json();

    console.log("Order Response:", orderResponseJson);

    orderId = orderResponseJson.orders[0];

    console.log("Created Order ID:", orderId);

    await apiContext.dispose();

});


// STEP 3: Validate API login
test('Web Login Test', async () => {

    console.log("Token inside test:", token);

    expect(token).toBeTruthy();

    console.log("Login API is successful");

});


// STEP 4: Skip UI login using API token
test('Skip Login and Verify Order', async ({ page }) => {

    await page.addInitScript(value => {

        window.localStorage.setItem('token', value);

    }, token);

    // Open application
    await page.goto("https://rahulshettyacademy.com/client/");

    // Navigate to My Orders
    await page.locator("button[routerlink*='myorders']").click();

    await page.locator("tbody").waitFor();

    const rows = page.locator("tbody tr");

    // Find the created order
    for (let i = 0; i < await rows.count(); ++i) {

        const rowOrderId = await rows.nth(i)
            .locator("th").textContent();

        if (rowOrderId && rowOrderId.includes(orderId)) {

            await rows.nth(i).locator("button").first().click();

            break;
        }
    }

    // Verify order details
    const orderIdDetails = await page.locator(".col-text").textContent();

    expect(orderIdDetails).toContain(orderId);

});
