const{test,expect,request} = require('@playwright/test')
const LoginPayLoad = 
{userEmail: "automation9@gmail.com", userPassword: "Test@123"}

let token; 

test.beforeAll( async()=>{

   const apiContext =   await request.newContext();
   const LoginResponse = await apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",
    {
        data:LoginPayLoad
    })

    expect(LoginResponse.ok()).toBeTruthy();
   const LoginResponseJson = await LoginResponse.json();
    token = LoginResponseJson.token;
    console.log(token);

});

test('Web Login Test', async () => {

    console.log("Token inside test:", token);

    expect(token).toBeTruthy();

    console.log("Login API is successful");

}); 