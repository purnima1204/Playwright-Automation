class loginPage{

    constructor(page)
    {
        this.page = page;
        this.signIn = page.locator("#login");
        this.mailId =page.locator("#userEmail");
        this.password = page.locator("#userPassword");
    }
    async goTo()
    {
        await this.page.goto("https://rahulshettyacademy.com/client/");

    }

    async vaildLogin(username,password)
    {
        await this.mailId.fill(username)
        await this.password .fill(password)
        await this.signIn.click();
        await this.page.waitForLoadState('networkidle')
    } 
}

module.exports = {loginPage};