import {test, expect} from "@playwright/test"

test("double clk", async({page})=>{

await page.goto("https://testautomationpractice.blogspot.com/")
const dblclk=await page.getByRole('button', { name: 'Copy Text' })

await dblclk.dblclick()
await page.waitForTimeout(3000)

})