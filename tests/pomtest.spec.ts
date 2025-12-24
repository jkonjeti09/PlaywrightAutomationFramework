import {test,expect} from '@playwright/test'
import * as myTestData from './testdata/sauceLabs.json'  

import {LoginPage} from './pages/loginPage'
import {HomePage} from './pages/homePage'

test('Handling E2E Scenario ', async ({ page }) => {

   const loginPage = new LoginPage(page)
   const homePage = new HomePage(page)

   await loginPage.launchUrl('https://www.saucedemo.com/')
   await loginPage.enterUserName(myTestData.validusername);
   await loginPage.enterPassword(myTestData.validPassword);
   await loginPage.clickSubmit();

});