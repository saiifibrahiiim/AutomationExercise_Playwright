import { Page, expect } from '@playwright/test';
import { SignupPageData } from '../data/SignupPageData';

export class SignupPage {
    constructor(private page: Page) { }

    async verifyEnterAccountInformationVisible() {
        await expect(this.page.getByText(SignupPageData.HEADING)).toBeVisible();
    }

    async fillAccountDetails(details: any) {
        // Select Title
        if (details.title === 'Mr') {
            await this.page.evaluate(() => {
                const radio = document.getElementById('id_gender1') as HTMLInputElement;
                if (radio) radio.checked = true;
            });
        } else {
            await this.page.evaluate(() => {
                const radio = document.getElementById('id_gender2') as HTMLInputElement;
                if (radio) radio.checked = true;
            });
        }

        // Name is pre-filled, so we usually don't need to fill it again unless we want to overwrite, skipping for now
        // Email is also pre-filled and disabled

        await this.page.locator('#password').fill(details.password);
        await this.page.locator('#days').selectOption(details.dob.day);
        await this.page.locator('#months').selectOption(details.dob.month);
        await this.page.locator('#years').selectOption(details.dob.year);
    }

    async selectNewsletter() {
        await this.page.getByLabel('Sign up for our newsletter!').check();
    }

    async selectSpecialOffers() {
        await this.page.getByLabel('Receive special offers from our partners!').check();
    }

    async fillAddressDetails(details: any) {
        await this.page.locator('[data-qa="first_name"]').fill(details.firstName);
        await this.page.locator('[data-qa="last_name"]').fill(details.lastName);
        await this.page.locator('[data-qa="company"]').fill(details.company);
        await this.page.locator('[data-qa="address"]').fill(details.address1);
        await this.page.locator('[data-qa="address2"]').fill(details.address2);

        await this.page.locator('[data-qa="country"]').selectOption(details.country);

        await this.page.locator('[data-qa="state"]').fill(details.state);
        await this.page.locator('[data-qa="city"]').fill(details.city);
        await this.page.locator('[data-qa="zipcode"]').fill(details.zipcode);
        await this.page.locator('[data-qa="mobile_number"]').fill(details.mobileNumber);
    }

    async clickCreateAccount() {
        await this.page.getByRole('button', { name: 'Create Account' }).click();
    }
}
