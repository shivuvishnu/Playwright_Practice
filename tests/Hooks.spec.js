const {test, expect}=require('@playwright/test')

let page;

test.beforeEach(async({browser}) => {
page=await browser.newPage();

await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
await page.getByRole('textbox', { name: 'Username' }).fill("Admin")
await page.getByRole('textbox', { name: 'Password' }).fill("admin123")
await page.getByRole('button', { name: 'Login' }).click()

})

test.afterEach(async ()=>{
page.locator('p.oxd-userdropdown-name').click()
await page.locator("//a[text()='Logout']").click()


})

test("verify checkbox", async()=>{

   await page.locator("//span[text()='Recruitment']").click()
   await page.evaluate(()=>{

        window.scrollBy(0,1500)
    })

   const checkbox=await page.locator("//div[@role='columnheader']//i[@class='oxd-icon bi-check oxd-checkbox-input-icon']")
   await checkbox.click()
   await expect(checkbox).toBeChecked()

   await page.waitForTimeout(2000)

})


test("verify textbox", async()=>{

   await page.locator("//span[text()='Time']").click()
  

   const txtbx=await page.getByRole('textbox', { name: 'Type for hints...' })
   await expect(txtbx).toBeEnabled();
   await txtbx.fill("Shiva")
   await page.waitForTimeout(2000)

})

