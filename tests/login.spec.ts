import { test, expect } from '../fixtures/testFixtures';

test.describe('Login Tests', () => {

    test.beforeEach(async ({ page }) => {
        await page.goto('/');
    });

    test('Login with valid credentials', async ({ page, loginPage }) => {

        await loginPage.login(
            'standard_user',
            'secret_sauce'
        );

        await expect(page).toHaveURL(/inventory/);
    });

    test('Login with invalid password', async ({ loginPage }) => {


        await loginPage.login(
            'standard_user',
            'wrong_password'
        );

        await expect(loginPage.errorMessage).toBeVisible();
    });

    test('Login with empty credentials', async ({ loginPage }) => {

        await loginPage.clickLogin();

        await expect(loginPage.errorMessage).toBeVisible();
    });

});