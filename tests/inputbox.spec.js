import {test, expect} from "@playwright/test"

test("Inputbox", async ({page})=>
{
await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
await expect(page.getByRole('textbox', { name: 'Username' })).toBeVisible();
await expect(page.getByRole('textbox', { name: 'Username' })).toBeEmpty();
await expect(page.getByRole('textbox', { name: 'Username' })).toBeEnabled();
await page.getByRole('textbox', { name: 'Username' }).fill("Admin")

await expect(page.getByRole('textbox', { name: 'Password' })).toBeVisible();
await expect(page.getByRole('textbox', { name: 'Password' })).toBeEmpty();
await expect(page.getByRole('textbox', { name: 'Password' })).toBeEnabled();
await page.getByRole('textbox', { name: 'Password' }).fill("admin123")


await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();

 
})