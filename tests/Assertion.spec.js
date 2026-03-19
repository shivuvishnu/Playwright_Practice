import {test, expect} from "@playwright/test"

test('Assertion', async ({page})=>{

  await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");

  //tohaveurl, verify url is visible
  await expect(page).toHaveURL("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")

  //tohavetitle, verigy title is visible
  const ttl=await page.title();
  await console.log(ttl);
  await expect(page).toHaveTitle(ttl);

  // ToBeVisible, verify textbox is visible
  const usr=await page.getByPlaceholder('Username')
  usr.fill("Admin")
  await expect(usr).toBeVisible();

  // Toenabled, verify textbox,button are enabled
  const pass = await page.getByPlaceholder('Password');
  pass.fill("admin123")
  await expect(pass).toBeEnabled();

  // Toenabled, verify textbox,button are enabled
  const lgnbtn = await page.getByRole('button');
  await expect(lgnbtn).toBeVisible();
  await lgnbtn.click();


  //Tobevisible, toHaveText, toContainText
   const leave = await page.locator("//span[text()='Leave']");
   await expect(leave).toBeVisible()
   await expect(leave).toHaveText("Leave")
   await expect(leave).toContainText("Lea")
   await leave.click();


   //tobechecked and nottobechecked
   const check = await page.locator('i.oxd-icon.bi-check.oxd-checkbox-input-icon')
   await check.click()
   await expect(check).toBeChecked();
   await check.click()
   await expect(check).not.toBeChecked();
   





















})