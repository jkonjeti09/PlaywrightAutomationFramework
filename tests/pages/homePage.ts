import { Locator,Page } from "@playwright/test";

//https://www.saucedemo.com/
export class HomePage{

   private readonly homePageHeader:Locator
   private readonly homePageTile:Locator
   private readonly inventoryitemname :Locator
   private readonly addToCart:Locator
   private readonly removeFromCart:Locator
   private readonly cartLink:Locator

   constructor(page:Page) {
    this.homePageHeader = page.locator("//div[@class='app_logo']")
    this.homePageTile = page.locator("//span[@class='title']")
    this.inventoryitemname = page.locator("(//div[@class='inventory_item_name '])[2]")
    this.addToCart = page.locator("#add-to-cart-sauce-labs-bike-light")
    this.removeFromCart = page.locator("//button[@id='remove-sauce-labs-bike-light']")
    this.cartLink=page.locator("span[@class='shopping_cart_badge']")
   }

   


}