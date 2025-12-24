import { test, expect } from '@playwright/test';

test('validate the checkbox Example on letskodeit page', async({page}) => {

    await page.goto('https://www.letskodeit.com/practice');

    // Expect a title "to contain" a substring.
    await expect(page).toHaveURL('https://www.letskodeit.com/practice');
    await expect(page).toHaveTitle('Practice Page');
    
    //checkbox validation
    //To validate "Benz" check box is selected
    await page.locator("//input[@id='benzcheck']").check();
    await expect(page.locator("//input[@id='benzcheck']")).toBeChecked();

    //to be checked
    await expect(page.locator("//input[@id='bmwcheck']")).not.toBeChecked();

       
});

test('validate the select class Example on letskodeit page', async({page}) => {

    await page.goto('https://www.letskodeit.com/practice');

    // Expect a title "to contain" a substring.
    await expect(page).toHaveURL('https://www.letskodeit.com/practice');
    await expect(page).toHaveTitle('Practice Page');
    
    await expect(page.locator("#select-class-example legend")).toContainText("Select Class Example");
    
    await page.locator("#carselect").selectOption("Benz");
    // with value
    await page.locator("#carselect").selectOption({value:"honda"});
    // with label
    await page.locator("#carselect").selectOption({label:"BMW"});
    // with index
    await page.locator("#carselect").selectOption({index:1});
      
       
});

test('validate the Multiple select class Example on letskodeit page', async({page}) => {

    await expect(page).toHaveURL('https://www.letskodeit.com/practice');
    await expect(page).toHaveTitle('Practice Page');
    
    //await page.locator().selectOption(['red', 'green', 'blue']);
});