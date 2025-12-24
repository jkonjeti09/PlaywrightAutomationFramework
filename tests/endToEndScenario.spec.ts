import {test, expect} from '@playwright/test'

import * as myTestData from './testdata/sauceLabs.json'  


test('Handling Readin data & Validate SauceLabs', async({page})=>{

    //Validate the SauceLabs Webpage is opened
    await page.goto('https://www.saucedemo.com/');
    await expect(page).toHaveTitle('Swag Labs');
 
    //Provide the Login Credentials
    await page.waitForLoadState()
    await page.locator("#user-name").focus()
    await page.locator("#user-name").fill(myTestData.validusername)
    await page.locator("#password").fill(myTestData.validPassword)
    await page.locator("#login-button").click();
 
    //Validate the Dashboard Header on HomePage
    await page.waitForLoadState()
    await expect(page).toHaveURL(/inventory/) 
    await expect(page.locator("//div[@class='app_logo']")).toHaveText("Swag Labs")
    await expect(page.locator("//span[@class='title']")).toHaveText("Products")

    //add cart
    
    await expect(page.locator("(//div[@class='inventory_item_name '])[2]")).toHaveText("Sauce Labs Bike Light")
    // const price = await page.locator("(//div[@class='inventory_item_price])[2]").textContent()
    // console.log("cost of Bike Light"+price)
    await page.locator("#add-to-cart-sauce-labs-bike-light").click();
    await page.locator("//button[@id='remove-sauce-labs-bike-light']").getByText("Remove");


    // click kart
    await page.locator("span[@class='shopping_cart_badge']").getByText("1");    
    await page.locator("//a[@class='shopping_cart_link']").click();
    
    //
    await page.waitForLoadState()
    await expect(page).toHaveURL(/cart/) 
    await expect(page).toHaveTitle("Swag Labs");
    await page.locator("//div[@class='inventory_item_name']").getByText("Sauce Labs Bike Light");
    await page.locator("#checkout").click()

      //provide Customer Details
    await page.waitForLoadState()
      await page.locator("//input[@id='first-name']").fill('TestFName');
    await page.locator("//input[@id='last-name']").fill('TestLName');
    await page.locator("//input[@id='postal-code']").fill('43016');
    await page.locator("//input[@id='continue']").click();
 
    //Complete the order placement
    await page.waitForLoadState()
    await page.locator("//button[@id='finish']").click();
 
    //Validate the Message "Thank you for your order!"
    await expect(page.locator("//h2[text()='Thank you for your order!']")).toBeVisible()

})