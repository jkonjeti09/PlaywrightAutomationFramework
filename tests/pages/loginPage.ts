import { Locator,Page } from "@playwright/test";
import BasePage from "./basePage";

//https://www.saucedemo.com/
export class LoginPage extends BasePage{

   private readonly userNameTextBox:Locator
   private readonly passwordTextBox:Locator
   private readonly submitButton:Locator

    constructor(page:Page) {
   super(page)//when ever extends is used super is used to retrieve the form basepage
   this.userNameTextBox = page.locator("#user-name")
    this.passwordTextBox = page.locator("#password")
    this.submitButton = page.locator("#login-button")
   }

   async launchUrl(url:string){
      await this.navigateTo(url)
   }

   async enterUserName(userName:string) {
      await this.fillText(this.userNameTextBox,userName)
   }

   async enterPassword(password:string) {
      await this.fillText(this.passwordTextBox,password)
   }
   async clickSubmit(){
      await this.clickElement(this.submitButton)
   }

}