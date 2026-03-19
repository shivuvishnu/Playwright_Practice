import {test, expect} from "@playwright/test"

test("webtables", async ({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/");
    await page.evaluate(()=>{
        window.scrollBy(0,3000);
 })
         const table= await page.locator("#productTable")
         const coloumn=await table.locator("thead tr th")
         console.log("no of columns ", await coloumn.count())

         const rows = await table.locator("tbody tr")
         console.log("no of rows ", await rows.count())

         await page.waitForTimeout(2000)


})