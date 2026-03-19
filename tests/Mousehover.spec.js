import {test, expect} from "@playwright/test"

test('mousehover', async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")

    await page.evaluate(()=>{

        window.scrollBy(0,1500)
    })

    const pointme=await page.getByRole('button', { name: 'Point Me' })
    const laptops=await page.getByRole('link', { name: 'Laptops' })


    await pointme.hover()
    await laptops.hover()

    await page.waitForTimeout(2000)




})