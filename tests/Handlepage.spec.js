import {test, expect, chromium} from "@playwright/test"

test("Handle pages",async({})=>{

const browser=await chromium.launch()
const context=await browser.newContext()
const page1 =await context.newPage()

await page1.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")

const pagepromise=await context.waitForEvent('page')
await page1.getByRole('link', { name: 'OrangeHRM, Inc' }).click()

const newpage=await pagepromise;
console.log(await newpage.title)

await page1.waitForTimeout(2000)
await newpage.waitForTimeout(2000)
})