const {test,expect} = require('@playwright/test');

test('Home Page',async ({page})=>{                                          // page is a fixture that we need to pass in anonoumous function ()                                                                         //page fixture contain so many function through that we can lunch web page, 
       await page.goto('https://www.demoblaze.com/index.html');            // click on element, to visibality of text or to click on element or to interact with elemet
       let titlepage=await page.title();
       console.log(titlepage);
       await expect(page).toHaveTitle('STORE')
       const urllink=page.url()
       console.log(urllink);
      await expect(page).toHaveURL('https://www.demoblaze.com/index.html');
       await page.close();

})