import { test, expect } from '@playwright/test';
import { threadName } from 'worker_threads';

//.only helps u to run only test
test('validate the title of letskodeit page', async({page}) => {

    await page.goto('https://www.letskodeit.com/practice');
  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle('Practice Page');


});


test('validate the Hide/Show Example on letskodeit page', async({page}) => {

    await page.goto('https://www.letskodeit.com/practice');

    // Expect a title "to contain" a substring.
    await expect(page).toHaveURL('https://www.letskodeit.com/practice');
    await expect(page).toHaveTitle('Practice Page');
    

    await expect(page.getByText('Element Displayed Example')).toBeVisible();
    await expect(page.locator("//input[@class='inputs displayed-class'][@placeholder='Hide/Show Example']")).toBeVisible();
    //&&

    let validateAndClickHide = page.locator("//input[@class='btn-style class2'][@value='Hide']");
    await validateAndClickHide.click();

    await expect(page.locator("//input[@class='inputs displayed-class'][@placeholder='Hide/Show Example']")).toBeHidden();
    //OR , 

    await page.locator("//input[@class='btn-style class2'][@value='Show']").click();
    await expect(page.locator("//input[@class='inputs displayed-class'][@placeholder='Hide/Show Example']")).toBeVisible();
    
});

    //await page.locator("//input[@name='enter-name']//following-sibling::input[2]").click();


test('validate Delete Button', async({page}) => {

    await page.goto('https://the-internet.herokuapp.com/add_remove_elements/');

    // Expect a title "to contain" a substring. using //to url
    await expect(page).toHaveURL(/.*add/);
    await expect(page.locator('#content h3')).toContainText("Add/Remove Elements");
    await expect(page.locator("//button[@class='added-manually']")).not.toHaveCount(1);


    //to have attribute
    //to have text
    
    await page.locator("//button[text()='Add Element']").click();
  
    // tohaveattribute
    await expect(page.locator("//button[@class='added-manually']")).toHaveAttribute('onclick','deleteElement()');
    
    // enabled
    await expect(page.locator("//button[@class='added-manually']")).toBeEnabled();
    
    // tohavetext
    expect(page.locator("//button[@class='added-manually']")).toHaveText('Delete');
  
});


test('Validate the OrangeHRM website - Login Profile and Logout the page',async({page})=>{
 
    //Validate the OrangeHRM Demo Webpage is opened
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    await expect(page).toHaveTitle('OrangeHRM');
 
    //Provide the Login Credentials
    await page.locator("//input[@name='username']").click();
    await page.locator("//input[@name='username']").fill('Admin');
    await page.locator("//input[@name='password']").fill('admin123');
    await page.locator("//button[@type='submit']").click();
 
    //Validate the Dashboard Header on HomePage
    await expect(page.locator("//h6[text()='Dashboard']")).toBeVisible();
 
    //Validate the User Profile on HomePage
    await expect(page.locator("(//img[@alt='profile picture'])[1]")).toHaveCount(1);
 
    //img[@alt='profile picture' or @class='oxd-userdropdown-img'])[1] -- combining 2 attributes in XPath
    //img[@alt='profile picture' and @class='oxd-userdropdown-img'] - using and operator
    //h6[contains(text(),'Time')] -- contains method
 
    //Validate the Logout the OrangeHRM Webpage
    await page.locator("//img[@class='oxd-userdropdown-img']").click();
    await page.locator("//a[@href='/web/index.php/auth/logout']").click();
    await expect(page).toHaveTitle('OrangeHRM');
   
       
});