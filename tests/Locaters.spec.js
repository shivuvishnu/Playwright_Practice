import {test, expect} from '@playwright/test'

test('Locaters', async ({page})=>{

    await page.goto("https://www.demoblaze.com/index.html")
    const login= await page.locator('id=login2')
    await expect(login).toBeVisible()
    await login.click();
    await page.locator("id=loginusername",'shivu')
    await page.fill("//input[@id='loginpassword']",'shivu123')
    await page.click("//button[text()='Log in']")

})