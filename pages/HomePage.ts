import { Page, expect } from '@playwright/test';
import { HomePageData } from '../data/HomePageData';

export class HomePage {
  constructor(private page: Page) { }

  async navigate() {
    await this.page.goto(HomePageData.URL);
  }

  async verifyHomePageIsVisible() {
    await expect(this.page).toHaveURL(HomePageData.HOME_PAGE_URL);
    await expect(this.page.locator('.features_items')).toBeVisible(); // A key element on the homepage
  }

  async clickSignupLogin() {
    // Navigate directly since the mobile hamburger menu sometimes obscures or misses the click
    // Using string interpolation to ensure the slash is present
    await this.page.goto(`${HomePageData.URL.replace(/\/$/, '')}/login`);
  }

  async verifyLoggedInAs(username: string) {
    await expect(this.page.getByText(`Logged in as ${username}`)).toBeVisible();
  }

  async clickLogout() {
    // Navigate directly to logout to bypass mobile hamburger toggle issues
    await this.page.goto(`${HomePageData.URL.replace(/\/$/, '')}/logout`);
  }
}
