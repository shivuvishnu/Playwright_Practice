import {test, expect} from "@playwright/test"

test("uploadfiles", async ({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/");
    await page.evaluate(()=>{
        window.scrollBy(0,1300);
 })

 await page.waitForSelector("#multipleFilesInput")

 const mltfile = await page.locator('#multipleFilesInput')
 await mltfile.setInputFiles(["tests/Uploadfile/Shivashankar_QA (2) (1).pdf","tests/Uploadfile/ANJALI I S IYER.pdf"])

 await page.waitForTimeout(2000)
 await mltfile.hover();

 await page.waitForTimeout(3000)
})