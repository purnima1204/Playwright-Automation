const{test,expect} = require('@playwright/test')
const {myLogin} = require('../pageobjects/myLogin');
const { POmanager } = require('../pageobjects/POmanager');

test('Login Test',async({page})=>{
  
   const login = new myLogin(page);
    const mailId = "automation9@gmail.com";
    const password = "Test@123";
   
    await login.goTo();
    await login.loginTo(mailId,password);

});