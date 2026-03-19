import {test, expect} from "@playwright/test"

test('import to pages', async ({context})=>{
   // Create two pages
const pageOne = await context.newPage();


await pageOne.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
const ttl1 = await pageOne.title()
console.log(ttl1);

const pagepromise=context.waitForEvent('page') //open's new page with empty tab , before clicking on link we need to create empty tab
await pageOne.click("//a[text()='OrangeHRM, Inc']") // clicking on link

//once we click on above link we get new page, so that pagepromise will get satisified 
const newpage=await pagepromise;
const ttl2 = await newpage.title()
console.log(ttl2)

await pageOne.waitForTimeout(2000)
await newpage.waitForTimeout(2000)


})