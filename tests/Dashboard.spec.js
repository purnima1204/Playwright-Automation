const{test,expect} = require('@playwright/test')
const { Dashboard} = require('../pageobjects/Dashboard')
const { loginPage} = require('../pageobjects/loginPage')
const {POmanager} = require('../pageobjects/POmanager');

test('Dashboard Page',async({page})=>{


const pom = new POmanager(page);
const mailId = "automation9@gmail.com";
const password = "Test@123";
const login = pom.getLoginPage();
const dashboard = pom.getDashboardPage();
const productName = "iphone 13 pro"; 


await login.goTo();
await login.vaildLogin(mailId,password);
await dashboard.searchProductAddToCart(productName);
await dashboard.navigateTocart();

});
