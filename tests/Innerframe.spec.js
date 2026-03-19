import {test, expect} from "@playwright/test"

test("inner frame", async({page})=>{

await page.goto("https://ui.vision/demo/webtest/frames/")
const frame3=await page.frame({url:'https://ui.vision/demo/webtest/frames/frame_3.html'})
await frame3.locator("//input[@name='mytext3']").fill("this is frame3")

const childfrm=await frame3.childFrames()[0]
await childfrm.locator("(//div[@class='AB7Lab Id5V1'])[1]").click();

await page.waitForTimeout(2000)


})