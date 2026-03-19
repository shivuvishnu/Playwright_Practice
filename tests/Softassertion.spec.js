import {test, expect} from "@playwright/test"

test('Softassertion', async ({page})=>
{

//hard asserrtion
 await page.goto("https://www.demoblaze.com/index.html")
 await expect(page).toHaveURL("https://www.demoblaze.com/index.htm")
 await expect(page).toHaveTitle('STORE')
 await expect(page.getByRole('link', { name: 'Home (current)' })).toBeVisible()

 //soft assertion
//  await expect.soft(page).toHaveURL("https://www.demoblaze.com/index.htm")
//  await expect.soft(page).toHaveTitle('STORE')
//  await expect.soft(page.getByRole('link', { name: 'Home (current)' })).toBeVisible()

})