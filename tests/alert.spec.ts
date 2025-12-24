
import { test, expect } from '@playwright/test';


test('validate the alert class Example on letskodeit page', async({page}) => {

    await page.goto('https://the-internet.herokuapp.com/javascript_alerts');

    // Expect a title "to contain" a substring.
    await page.locator("//button[text()='Click for JS Alert']").click();   
    
    await expect(page.locator("#result")).toHaveText("You successfully clicked an alert");   
    

});

test('validate the', async({page}) => {

    await page.goto('https://the-internet.herokuapp.com/javascript_alerts');
    
    page.on('dialog', async(alert) => {

        let alertmsg = alert.message();
        expect(alertmsg).toEqual('I am a JS Alert');
        await page.waitForTimeout(10000);
        await expect(page.locator("#result")).toHaveText("You successfully clicked an alert");
    })

await page.locator("//button[text()='Click for JS Alert']").click();   
});



  //await alert.accept();
      //  await alert.accept("hello Jagannath");
      