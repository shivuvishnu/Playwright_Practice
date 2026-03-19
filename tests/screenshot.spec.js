import {test, expect} from "@playwright/test"

test("page Screenshot", async({page})=>{
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
    await page.waitForTimeout(2000)
    await page.screenshot({path:"tests/Screenshots/"+"Home1.png"})
    
    await page.waitForTimeout(1000)

})

test("full page Screenshot", async({page})=>{
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
    await page.getByRole('textbox', { name: 'Username' }).fill("Admin")
    await page.getByRole('textbox', { name: 'Password' }).fill("admin123")
    await page.getByRole('button', { name: 'Login' }).click()
    await page.waitForTimeout(3000)
    await page.screenshot({path:"tests/Screenshots/"+"Dashboard.png",fullPage:true})
    
    await page.waitForTimeout(1000)

})

test.only("Take the screenshot of the element", async({page})=>{
    await page.goto("https://www.demoblaze.com/index.html")
    await page.evaluate(()=>{
      window.scrollBy(0,400);

    })
   await page.locator("//body/div[@id='contcont']/div[@class='row']/div[@class='col-lg-9']/div[@id='tbodyid']/div[1]/div[1]")
   .screenshot({path:"tests/Screenshots/"+"samsung.png"})
   await page.waitForTimeout(2000)
})