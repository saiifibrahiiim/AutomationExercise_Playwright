import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { SignupLoginPage } from '../pages/SignupLoginPage';
import { SignupPage } from '../pages/SignupPage';
import { AccountCreatedPage } from '../pages/AccountCreatedPage';
import { DeleteAccountPage } from '../pages/DeleteAccountPage';
import { SignupLoginPageData } from '../data/SignupLoginPageData';
import { SignupPageData } from '../data/SignupPageData';

test.describe('Test Case 1: Register User', () => {
    test('should register a new user successfully', async ({ page }) => {
        const homePage = new HomePage(page);
        const signupLoginPage = new SignupLoginPage(page);
        const signupPage = new SignupPage(page);
        const accountCreatedPage = new AccountCreatedPage(page);
        const deleteAccountPage = new DeleteAccountPage(page);

        // Use unique random email and username from Test Data
        const uniqueEmail = SignupLoginPageData.generateUniqueEmail();
        const username = SignupLoginPageData.USERNAME;

        // 1. Launch browser (implicitly handled by Playwright test context)
        // 2. Navigate to url 'http://automationexercise.com'
        await homePage.navigate();

        // 3. Verify that home page is visible successfully
        await homePage.verifyHomePageIsVisible();

        // 4. Click on 'Signup / Login' button
        await homePage.clickSignupLogin();

        // 5. Verify 'New User Signup!' is visible
        await signupLoginPage.verifyNewUserSignupVisible();

        // 6. Enter name and email address
        await signupLoginPage.enterSignupDetails(username, uniqueEmail);

        // 7. Click 'Signup' button
        await signupLoginPage.clickSignup();

        // 8. Verify that 'ENTER ACCOUNT INFORMATION' is visible
        await signupPage.verifyEnterAccountInformationVisible();

        // 9. Fill details: Title, Name, Email, Password, Date of birth
        // 10. Select checkbox 'Sign up for our newsletter!'
        // 11. Select checkbox 'Receive special offers from our partners!'
        // 12. Fill details: First name, Last name, Company, Address, Address2, Country, State, City, Zipcode, Mobile Number
        const accountDetails = SignupPageData.ACCOUNT_DETAILS;

        await signupPage.fillAccountDetails(accountDetails);
        await signupPage.selectNewsletter();
        await signupPage.selectSpecialOffers();
        await signupPage.fillAddressDetails(accountDetails);

        // 13. Click 'Create Account button'
        await signupPage.clickCreateAccount();

        // 14. Verify that 'ACCOUNT CREATED!' is visible
        await accountCreatedPage.verifyAccountCreatedVisible();

        // 15. Click 'Continue' button
        await accountCreatedPage.clickContinue();

        // 16. Verify that 'Logged in as username' is visible
        await homePage.verifyLoggedInAs(username);

        // 17. Click 'Delete Account' button
        await deleteAccountPage.clickDeleteAccount();

        // 18. Verify that 'ACCOUNT DELETED!' is visible and click 'Continue' button
        await deleteAccountPage.verifyAccountDeletedVisible();
        await deleteAccountPage.clickContinue();
    });
});
