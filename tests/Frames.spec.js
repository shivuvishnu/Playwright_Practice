import {test, expect} from "@playwright/test"

test('frames', async({page})=>{

await page.goto("https://ui.vision/demo/webtest/frames/")
const allframes=await page.frames()
console.log("the length of the frames " + allframes.length)

const frame1=await page.frameLocator("//head/following-sibling::frameset/frame[1]")
await frame1.locator("//input[@name='mytext1']").fill("This is shivashankar")
await page.waitForTimeout(2000)


})