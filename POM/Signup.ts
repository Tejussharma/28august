import { Locator, Page} from '@playwright/test';

export class Signup{

    readonly page: Page;
    readonly Email_Address: Locator;
    readonly name : Locator;
    readonly signUpBtn: Locator;

    constructor(page: Page){
        this.page = page;
        this.Email_Address = page.locator("//input[@data-qa='signup-email']");
        this.signUpBtn = page.locator("//button[@data-qa='signup-button']");
        this.name= page.locator("//input[@data-qa='signup-name']");


    }

    async doSignup(email:string,name:string){

        this.name.fill(name);
        this.Email_Address.fill(email);     
        this.signUpBtn.click();

    }

    





}