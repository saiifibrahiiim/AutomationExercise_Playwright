import { Page, expect } from '@playwright/test';
import { DeleteAccountPageData } from '../data/DeleteAccountPageData';

export class DeleteAccountPage {
    constructor(private page: Page) { }

    async clickDeleteAccount() {
        // Navigate directly to delete_account to bypass mobile hamburger toggle issues
        await this.page.goto('https://automationexercise.com/delete_account');
    }

    async verifyAccountDeletedVisible() {
        await expect(this.page.getByText(DeleteAccountPageData.SUCCESS_MESSAGE, { exact: true })).toBeVisible();
    }

    async clickContinue() {
        await this.page.getByRole('link', { name: 'Continue' }).click();
    }
}
