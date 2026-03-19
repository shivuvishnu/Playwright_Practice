import {test, expect} from "@playwright/test"

test("Bootstrap dropdown", async({page})=>{

    await page.goto("https://getbootstrap.com/docs/4.0/components/dropdowns/")
    await page.evaluate(()=>{

        window.scrollBy(0,600);
 })

 await page.getByRole('button', { name: 'Dropdown button' }).click()
let options = await page.locator("//button/following-sibling::div[@aria-labelledby='dropdownMenuButton']/a")
await expect(options).toHaveCount(3)
const opt=await options.allTextContents()
console.log(opt)
await page.locator("//button/following-sibling::div[@aria-labelledby='dropdownMenuButton']/a[3]").click()
await page.waitForTimeout(3000)
})