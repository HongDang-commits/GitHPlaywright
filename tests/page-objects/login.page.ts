import {Locator,Page} from "@playwright/test";
export class LoginPage{
    readonly usernameInput: Locator;
    readonly passwordInput: Locator;
    readonly submitButton:Locator;

    constructor (private page: Page){
        this.usernameInput = page.getByRole('textbox', { name: 'Username or email address *' });
        this.passwordInput = page.getByRole('textbox', { name: 'Password *' });
        this.submitButton = page.getByRole('button', { name: 'Log in' });
    }

    async navigate(){
        await this.page.goto("https://demo.testarchitect.com/");
    }

    async login(username:string,password:string){
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.submitButton.click;
    }

    async getErrorMessage(){
        return this.page.getByRole('alert');
    }

}