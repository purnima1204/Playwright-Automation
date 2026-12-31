const{test,expect} = require('@playwright/test')
const{customtest} = require('../utils/test-base')
const {loginPage} = require('../pageobjects/loginPage')
const dataset = JSON.parse(JSON.stringify(require("../utils/order-TestData.json")));

for(const data of dataset){


test(`@web Client App Login for ${data.productName}`,async({page})=>{

const login = new loginPage(page);

//const mailId = "automation9@gmail.com";
//const password = "Test@123";

await login.goTo();
await login.vaildLogin(data.username,data.password);

});
}

customtest.only('App-Login ',async({page,testDataForOrder})=>{

const login = new loginPage(page);

//const mailId = "automation9@gmail.com";
//const password = "Test@123";

await login.goTo();
await login.vaildLogin(testDataForOrder.username,testDataForOrder.password);

});
