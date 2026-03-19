import {test, expect} from "@playwright/test"

test("Datepicker", async({page})=>{
await page.goto("https://testautomationpractice.blogspot.com/")
await page.evaluate(() => {
  window.scrollBy(0, 1000); // Scroll down 500px
});

await page.fill("#datepicker", "02/01/2026")

await page.waitForTimeout(2000)

})