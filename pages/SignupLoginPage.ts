import { Page, expect } from '@playwright/test';
import { SignupLoginPageData } from '../data/SignupLoginPageData';

export class SignupLoginPage {
    constructor(private page: Page) { }

    async verifyNewUserSignupVisible() {
        await expect(this.page.getByRole('heading', { name: SignupLoginPageData.HEADING })).toBeVisible();
    }

    async enterSignupDetails(name: string, email: string) {
        await this.page.locator('[data-qa="signup-name"]').fill(name);
        await this.page.locator('[data-qa="signup-email"]').fill(email);
    }

    async clickSignup() {
        await this.page.getByRole('button', { name: 'Signup' }).click();
    }

    async verifyLoginToYourAccountVisible() {
        await expect(this.page.locator('.login-form > h2')).toHaveText(SignupLoginPageData.LOGIN_HEADING);
    }

    async enterLoginDetails(email: string, password: string) {
        await this.page.locator('[data-qa="login-email"]').fill(email);
        await this.page.locator('[data-qa="login-password"]').fill(password);
    }

    async clickLogin() {
        await this.page.locator('[data-qa="login-button"]').click();
    }

    async verifyIncorrectEmailOrPasswordError() {
        await expect(this.page.getByText(SignupLoginPageData.ERROR_INCORRECT_LOGIN)).toBeVisible();
    }

    async verifyEmailAlreadyExistsError() {
        await expect(this.page.getByText(SignupLoginPageData.ERROR_EMAIL_EXISTS)).toBeVisible();
    }
}
