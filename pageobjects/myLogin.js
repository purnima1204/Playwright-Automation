class myLogin{

    constructor(page){
     
        this.page = page;
        this.mailId =page.locator("#userEmail");
        this.password = page.locator("#userPassword"); 
        this.signIn = page.locator("#login");
    }

   async goTo(){
        
       await this.page.goto("https://rahulshettyacademy.com/client/");
    }

    async loginTo(mail,pass){
          await this.mailId.fill(mail);
          await this.password.fill(pass);
          await this.signIn.click();
          await this.page.waitForLoadState('networkidle');
    }
}

module.exports ={myLogin};