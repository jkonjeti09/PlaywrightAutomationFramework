import {test, expect} from '@playwright/test'
 
    test('Handling iframes', async({page})=>{


    await page.goto('https://ui.vision/demo/webtest/frames/')

    const allFrames = page.frames()
    console.log(allFrames.length)
    const frame1 = page.frameLocator("//frame[@src='frame_1.html']")

    //when we r not sure about the locator position
    await frame1?.locator("//input[@name='mytext1']").fill('Admin')
    await page.waitForTimeout(2000);    

})



test('Second way of handling frames', async({page})=>{

    await page.goto('https://ui.vision/demo/webtest/frames/')

    const allFrames = page.frames()
    console.log(allFrames.length)
    const frame1 = page.frame({url:'https://ui.vision/demo/webtest/frames/frame_1.html'})

    //when we r not sure about the locator position
    await frame1?.locator("//input[@name='mytext1']").fill('Admin')
    await page.waitForTimeout(2000);    

})


test(' handling iframe3', async({page})=>{

    await page.goto('https://ui.vision/demo/webtest/frames/')
 
       await expect(page).toHaveTitle('Frames - Web Automation Test')
       const allFrames = page.frames()
       console.log(allFrames.length);
       const frame3 = page.frame({url: 'https://ui.vision/demo/webtest/frames/frame_3.html'})
       await frame3?.locator("//input[@name='mytext3']").fill('Test')
       await page.waitForTimeout(3000)
 
           
           
        //Assigning child frames to a variable
        const cFrames = frame3?.childFrames();
        console.log(`Found ${cFrames.length} child frames`);
 
 
        //select the radio button
        await cFrames[0]?.locator("//span[text()='I am a human']").click();
        await page.waitForTimeout(3000);  
 
 
        //select the checkbox
        await cFrames[0]?.locator("(//span[@class='aDTYNe snByac n5vBHf OIC90c'])[2]").click();
        await page.waitForTimeout(3000);  
 
        //select a value from dropdown box
        await cFrames[0]?.locator("//span[text()='Choose']").click();
        await cFrames[0]?.locator("(//div[@data-value='Yes'])[2]").click();
        await page.waitForTimeout(3000);  
 
        //click on Next button
        await cFrames[0]?.locator("//span[text()='Next']").click();
        await page.waitForTimeout(3000);  
 
        await cFrames[0]?.locator("//textarea[@class='KHxj8b tL9Q4c']").click();
        await cFrames[0]?.locator("//textarea[@class='KHxj8b tL9Q4c']").fill("Entered the value in next page");
        await page.waitForTimeout(3000);
 
 
        await cFrames[0]?.locator("//span[text()='Submit']").click();
        await page.waitForTimeout(3000);
 
       

})



