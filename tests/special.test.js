const {test, expect} = require('@playwright/test');

test('test @smoke', async ({page}) => {
    await page.goto("https://rahulshettyacademy.com/angularpractice/");
    await page.locator('input[name="name"]').first().fill('mohamed');
    await page.locator('input[name="email"]').pressSequentially('mohamedshanab205@gmail.com');
    await page.getByPlaceholder('Password').pressSequentially('mohamed');
    await page.getByLabel('Check me out if you Love IceCreams!').check();
    await page.getByRole('radio', { name: 'Employed' }).click();
    await page.getByRole('button', { name: 'Submit' }).click();
    await page.getByText('Success! The Form has been submitted successfully!.').isVisible();
    await page.getByRole('link', { name: 'Shop' }).click();
    await page.locator('app-card').filter({hasText:'Nokia Edge'}).getByRole('button').click();

    await page.pause();

    ;});