import { Page, expect } from '@playwright/test';
import { AccountCreatedPageData } from '../data/AccountCreatedPageData';

export class AccountCreatedPage {
    constructor(private page: Page) { }

    async verifyAccountCreatedVisible() {
        await expect(this.page.getByText(AccountCreatedPageData.SUCCESS_MESSAGE, { exact: true })).toBeVisible();
    }

    async clickContinue() {
        await this.page.getByRole('link', { name: 'Continue' }).click();
    }
}
