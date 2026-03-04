import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { SignupLoginPage } from '../pages/SignupLoginPage';
import { SignupPage } from '../pages/SignupPage';
import { AccountCreatedPage } from '../pages/AccountCreatedPage';
import { LoginTestData } from '../data/LoginTestData';
import { SignupPageData } from '../data/SignupPageData';

test.describe('Logout User', () => {

    test('Test Case 4: Logout User', async ({ page }) => {
        const homePage = new HomePage(page);
        const signupLoginPage = new SignupLoginPage(page);
        const signupPage = new SignupPage(page);
        const accountCreatedPage = new AccountCreatedPage(page);

        // Pre-requisite: Create a user dynamically to ensure valid login
        const dynamicEmail = `logoutuser_${Date.now()}@yopmail.com`;
        const dynamicName = 'Logout Test User';

        await homePage.navigate();
        await homePage.clickSignupLogin();
        await signupLoginPage.enterSignupDetails(dynamicName, dynamicEmail);
        await signupLoginPage.clickSignup();
        await signupPage.fillAccountDetails({ ...SignupPageData.ACCOUNT_DETAILS, password: LoginTestData.VALID_USER.password });
        await signupPage.selectNewsletter();
        await signupPage.selectSpecialOffers();
        await signupPage.fillAddressDetails(SignupPageData.ACCOUNT_DETAILS);
        await signupPage.clickCreateAccount();
        await accountCreatedPage.clickContinue();
        await homePage.clickLogout();

        // === Execution of Test Case 4 proper ===

        // 1. Launch browser
        // 2. Navigate to url 'http://automationexercise.com'
        await homePage.navigate();

        // 3. Verify that home page is visible successfully
        await homePage.verifyHomePageIsVisible();

        // 4. Click on 'Signup / Login' button
        await homePage.clickSignupLogin();

        // 5. Verify 'Login to your account' is visible
        await signupLoginPage.verifyLoginToYourAccountVisible();

        // 6. Enter correct email address and password
        await signupLoginPage.enterLoginDetails(dynamicEmail, LoginTestData.VALID_USER.password);

        // 7. Click 'login' button
        await signupLoginPage.clickLogin();

        // 8. Verify that 'Logged in as username' is visible
        await homePage.verifyLoggedInAs(dynamicName);

        // 9. Click 'Logout' button
        await homePage.clickLogout();

        // 10. Verify that user is navigated to login page
        await signupLoginPage.verifyLoginToYourAccountVisible();
    });
});
