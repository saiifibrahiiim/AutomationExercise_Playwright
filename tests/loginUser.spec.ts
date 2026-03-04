import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { SignupLoginPage } from '../pages/SignupLoginPage';
import { SignupPage } from '../pages/SignupPage';
import { AccountCreatedPage } from '../pages/AccountCreatedPage';
import { DeleteAccountPage } from '../pages/DeleteAccountPage';
import { LoginTestData } from '../data/LoginTestData';
import { SignupPageData } from '../data/SignupPageData';

test.describe('Login User', () => {

    test('Test Case 2: Login User with correct email and password', async ({ page }) => {
        const homePage = new HomePage(page);
        const signupLoginPage = new SignupLoginPage(page);
        const signupPage = new SignupPage(page);
        const accountCreatedPage = new AccountCreatedPage(page);
        const deleteAccountPage = new DeleteAccountPage(page);

        // Pre-requisite: We need a valid user to exist. We will dynamically register one here
        // to ensure the test is robust and isolated.
        const dynamicEmail = `validuser_${Date.now()}@yopmail.com`;
        const dynamicName = 'Valid Test User';

        // === Registration Flow ===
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

        // Log out so we can test the explicit login flow from scratch
        await homePage.clickLogout();

        // === Execution of Test Case 2 proper ===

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

        // 9. Click 'Delete Account' button
        await deleteAccountPage.clickDeleteAccount();

        // 10. Verify that 'ACCOUNT DELETED!' is visible
        await deleteAccountPage.verifyAccountDeletedVisible();
    });

    test('Test Case 3: Login User with incorrect email and password', async ({ page }) => {
        const homePage = new HomePage(page);
        const signupLoginPage = new SignupLoginPage(page);

        // 1. Launch browser
        // 2. Navigate to url 'http://automationexercise.com'
        await homePage.navigate();

        // 3. Verify that home page is visible successfully
        await homePage.verifyHomePageIsVisible();

        // 4. Click on 'Signup / Login' button
        await homePage.clickSignupLogin();

        // 5. Verify 'Login to your account' is visible
        await signupLoginPage.verifyLoginToYourAccountVisible();

        // 6. Enter incorrect email address and password
        await signupLoginPage.enterLoginDetails(LoginTestData.INVALID_USER.email, LoginTestData.INVALID_USER.password);

        // 7. Click 'login' button
        await signupLoginPage.clickLogin();

        // 8. Verify error 'Your email or password is incorrect!' is visible
        await signupLoginPage.verifyIncorrectEmailOrPasswordError();
    });
});
