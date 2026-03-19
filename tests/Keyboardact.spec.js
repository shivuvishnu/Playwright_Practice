import {test, expect} from "@playwright/test"

test("Keyboardaction", async({page})=>{

await page.goto("https://gotranscript.com/text-compare")

await page.fill("//textarea[@name='text1']", "Welcome to automation")

await page.keyboard.press("Control+A")
await page.keyboard.press("Control+C")

await page.keyboard.press("Tab")
// await page.keyboard.up("Tab")

await page.keyboard.press("Control+V")

await page.waitForTimeout(3000)


})