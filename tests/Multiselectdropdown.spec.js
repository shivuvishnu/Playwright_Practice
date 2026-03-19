import {test, expect} from "@playwright/test"

test("MultiDropdown", async ({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")

    await page.evaluate(()=>
        {
        window.scrollBy(0,500);
       })
    const opt=await page.locator("//select[@id='colors']");
    const values=await opt.allTextContents();
    console.log(values)
    await opt.selectOption(['Red','Green'])
    await expect(page.locator("//select[@id='colors']")).toHaveValues(['red','green'])


await page.waitForTimeout(2000)
});
