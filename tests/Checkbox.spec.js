import {test, expect} from "@playwright/test"

test('checkboxes', async({page})=>{

await page.goto('https://testautomationpractice.blogspot.com/')
await page.evaluate(() => {
  window.scrollBy(0, 300); // Scroll down 500px
});

await page.getByRole('checkbox', { name: 'Monday' }).check();
await expect(page.locator("//input[@id='Monday']")).toBeChecked()
await expect(page.getByLabel('Monday')).isChecked();
expect(isChecked).toBeTruthy();
// await expect(page.locator("//input[@id='sunday']").isChecked()).toBeFalsy();











})