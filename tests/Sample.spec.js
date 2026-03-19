import {test, expect} from "@playwright/test"

test("Dailog", async({page})=>{

await page.goto("https://testautomationpractice.blogspot.com/")

 page.evaluate(()=>{


        window.scrollBy(0,200);
})
await page.on('dialog', async dialog=>{
await dialog.dismiss();
await page.waitForTimeout(2000)

})

await page.getByText('Confirmation Alert', { exact: true }).click()
await page.waitForTimeout(2000)


})