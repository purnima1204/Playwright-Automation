
const { Dashboard } = require("./Dashboard");
const { loginPage } = require("./loginPage");
const { myLogin } = require("./myLogin");

class POmanager{

    constructor(page){
        this.page = page;
        this.login = new loginPage(this.page);
        this.dashboard = new Dashboard(this.page);
        this.loginpage = new myLogin(this.page);
    }

    getLoginPage(){
        return this.login;
    }
     getDashboardPage(){
        return this.dashboard;
    }
}

module.exports = { POmanager };