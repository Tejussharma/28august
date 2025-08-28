import { Locator, Page} from '@playwright/test';

export class Login{

    readonly page: Page;
    readonly Email_Address: Locator;
    readonly Password : Locator;
    readonly signInBtn: Locator;

    constructor(page: Page){
        this.page = page;
        this.Email_Address = page.locator("//input[@data-qa='login-email']");
        this.Password =  page.locator("//input[@data-qa='login-password']");
        this.signInBtn = page.locator("//button[@data-qa='login-button']");
    }

    async doLogin(email:string,password:string){

        this.Email_Address.fill(email);
        this.Password.fill(password);
        this.signInBtn.click();

    }

    





}