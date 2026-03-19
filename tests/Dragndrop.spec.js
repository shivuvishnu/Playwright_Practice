import {test, expect} from "@playwright/test"

test("Drag and drop", async({page})=>{
await page.goto("https://testautomationpractice.blogspot.com/")

await page.evaluate(()=>{

    window.scrollBy(0,200)
})


const src=await page.getByText('Drag me to my target', { exact: true })
const trg=await page.getByText('Drop here', { exact: true })

await src.dragTo(trg)

await page.waitForTimeout(2000)


})