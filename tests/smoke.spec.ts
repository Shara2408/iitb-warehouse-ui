import {test,expect} from '@playwright/test';
test('login and render the warehouse grid',async({page})=>{
 const username=process.env.EVAL_TECHNICIAN_USERNAME||'demo_technician';
 const password=process.env.EVAL_TECHNICIAN_PASSWORD||'LocalDemoPass123!';
 await page.goto('/');
 await page.getByLabel('Username').fill(username);
 await page.getByLabel('Password').fill(password);
 await page.getByRole('button',{name:'Sign in'}).click();
 await expect(page.getByRole('heading',{name:'Warehouse overview'})).toBeVisible();
 await expect(page.getByRole('button',{name:/A1 Transfer/})).toBeVisible();
});
