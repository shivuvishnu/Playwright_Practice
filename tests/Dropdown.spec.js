import {test, expect} from "@playwright/test"

test("Dropdown", async ({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")
    await page.evaluate(()=>{
        window.scrollBy(0,400);
 })

// await page.getByRole('combobox', { name: 'Country:' }).selectOption("India") // visible text
// await page.getByRole('combobox', { name: 'Country:' }).selectOption({label:'India'}) //visible text
// await page.getByRole('combobox', { name: 'Country:' }).selectOption({value:'brazil'}) //by using value
// await page.getByRole('combobox', { name: 'Country:' }).selectOption({index: 3}) //by using index

//total number of options in a dropdown
const options=await page.locator("//select[@id='country']/option")
const opt=await options.allTextContents();
console.log(opt)

// find the specific element in the dropdown

await expect(options).toHaveValue('india')

await page.waitForTimeout(3000)
})