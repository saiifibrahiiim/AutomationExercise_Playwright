import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { SignupLoginPage } from '../pages/SignupLoginPage';
import { SignupPage } from '../pages/SignupPage';
import { AccountCreatedPage } from '../pages/AccountCreatedPage';
import { LoginTestData } from '../data/LoginTestData';
import { SignupPageData } from '../data/SignupPageData';

test.describe('Register Existing User', () => {

    test('Test Case 5: Register User with existing email', async ({ page }) => {
        const homePage = new HomePage(page);
        const signupLoginPage = new SignupLoginPage(page);
        const signupPage = new SignupPage(page);
        const accountCreatedPage = new AccountCreatedPage(page);

        // Pre-requisite: Seed an existing user to ensure the email is taken
        const existingEmail = `existinguser_${Date.now()}@yopmail.com`;
        const existingName = 'Existing User';

        await homePage.navigate();
        await homePage.clickSignupLogin();
        await signupLoginPage.enterSignupDetails(existingName, existingEmail);
        await signupLoginPage.clickSignup();
        await signupPage.fillAccountDetails({ ...SignupPageData.ACCOUNT_DETAILS, password: LoginTestData.VALID_USER.password });
        await signupPage.selectNewsletter();
        await signupPage.selectSpecialOffers();
        await signupPage.fillAddressDetails(SignupPageData.ACCOUNT_DETAILS);
        await signupPage.clickCreateAccount();
        await accountCreatedPage.clickContinue();
        await homePage.clickLogout();

        // === Execution of Test Case 5 proper ===

        // 1. Launch browser
        // 2. Navigate to url 'http://automationexercise.com'
        await homePage.navigate();

        // 3. Verify that home page is visible successfully
        await homePage.verifyHomePageIsVisible();

        // 4. Click on 'Signup / Login' button
        await homePage.clickSignupLogin();

        // 5. Verify 'New User Signup!' is visible
        await signupLoginPage.verifyNewUserSignupVisible();

        // 6. Enter name and already registered email address
        await signupLoginPage.enterSignupDetails('Duplicate Guy', existingEmail);

        // 7. Click 'Signup' button
        await signupLoginPage.clickSignup();

        // 8. Verify error 'Email Address already exist!' is visible
        await signupLoginPage.verifyEmailAlreadyExistsError();
    });
});
