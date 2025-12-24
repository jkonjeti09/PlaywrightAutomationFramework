// Practise page https://demo.automationtesting.in/Windows.html
import {test, expect} from '@playwright/test'
 
test('Handling Tab & Windows', async({page})=>{

    await page.goto('https://demo.automationtesting.in/Windows.html')
    await expect(page).toHaveTitle('Frames & windows')
     await page.locator("//a[@href='#Multiple']").click();
 
    const [newTab] = await Promise.all([
         page.waitForEvent('popup'), await page.locator("(//button[@class='btn btn-info'])[2]").click()
         ])

    // await page.waitForTimeout(9000)
    console.log(page.context().pages().length)
    const newWindows = newTab.context().pages();
 
   // Select page2 (index 2)
    const newTab2 = newWindows[1];
    // const newTab2Url = newTab2.url();
    //how to get the title of each pages ??
    // console.log("Tab2 URL", newTab2Url);
 
   
    await newTab2.waitForLoadState()
    await expect(newTab2.locator("//a[@href='/documentation']")).toBeVisible()
    await newTab2.close()
    await page.waitForTimeout(5000)

})