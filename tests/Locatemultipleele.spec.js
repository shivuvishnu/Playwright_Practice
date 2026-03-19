import {expect, test} from '@playwright/test'

test('Locatemultiple element', async ({page})=>{

await page.goto("https://www.demoblaze.com/index.html")

// print all the hyperlinktext in the page
// const links=await page.$$('a')

// for (const link of links)
// {
//     const text  =await link.textContent()
//     console.log(text)

// }


//print the specific hyperlinktext in the webpage
await page.waitForSelector("//div[@id='tbodyid']//h4")
const links=await page.$$("//div[@id='tbodyid']//h4")
for (const link of links)
{
    const linktext=await link.textContent();
    console.log(linktext);
}

})

