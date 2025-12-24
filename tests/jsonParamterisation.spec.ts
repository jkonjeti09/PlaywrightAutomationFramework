import {test, expect} from '@playwright/test'

import * as myTestData from './testdata/loginpage.json'  


test('Handling Readin data', async({page})=>{

    //Validate the OrangeHRM Demo Webpage is opened
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    await expect(page).toHaveTitle('OrangeHRM');
 
    //Provide the Login Credentials
    await page.locator("//input[@name='username']").click();
    await page.locator("//input[@name='username']").fill(myTestData.validusername);
    await page.locator("//input[@name='password']").fill(myTestData.validPassword);
    await page.locator("//button[@type='submit']").click();
 
    //Validate the Dashboard Header on HomePage
    await expect(page.locator("//h6[text()='Dashboard']")).toBeVisible();
 
    //Validate the User Profile on HomePage
    await expect(page.locator("(//img[@alt='profile picture'])[1]")).toHaveCount(1);
 
 
    //Validate the Logout the OrangeHRM Webpage
    await page.locator("//img[@class='oxd-userdropdown-img']").click();
    await page.locator("//a[@href='/web/index.php/auth/logout']").click();
    await expect(page).toHaveTitle('OrangeHRM');
   
   


})
