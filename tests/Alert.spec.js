import {test, expect} from "@playwright/test"

test.skip("Alert with ok", async({page})=>{
    page.goto("https://testautomationpractice.blogspot.com/")

page.on('dialog', async dialog=>{
  expect(dialog.type()).toContain('alert')
  expect(dialog.message()).toContain('I am an alert box!')
  await dialog.accept();
})

await page.getByRole('button', { name: 'Simple Alert' }).click();
await page.waitForTimeout(5000)

});


test.skip("Confirmation dailog- Alert with ok and cancel", async({page})=>{
page.goto("https://testautomationpractice.blogspot.com/");

page.on('dialog', async dialog=>{
  expect(dialog.type()).toContain('confirm')
  expect(dialog.message()).toContain('Press a button!')
  await dialog.accept();
  
})

await page.click("//button[text()='Confirmation Alert']")
await expect(page.getByText('You pressed OK!', { exact: true })).toHaveText("You pressed OK!")
await page.waitForTimeout(5000)

});


test("prompt dailog- Alert with ok and cancel", async({page})=>{
page.goto("https://testautomationpractice.blogspot.com/");

page.on('dialog', async dialog=>{
  expect(dialog.type()).toContain('prompt')
  expect(dialog.message()).toContain('Please enter your name:')
  expect(dialog.defaultValue()).toContain('Harry Potter')
  await dialog.accept("Shivu");
  
})

await page.click("//button[text()='Prompt Alert']")
await expect(page.getByText('Hello Shivu! How are you today?', { exact: true })).toHaveText("Hello Shivu! How are you today?")
await page.waitForTimeout(5000)

});