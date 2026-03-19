import {test, expect} from "@playwright/test"

test("right click", async ({page})=>{
await page.goto("http://swisnl.github.io/jQuery-contextMenu/demo.html")

    page.evaluate(()=>{

    window.scrollBy(0,200);

})
//cpaturing rightclick element
const rightclk=await page.getByText('right click me', { exact: true })
//performing rightclick
await rightclk.click({button : "right"});
await page.waitForTimeout(3000)

})