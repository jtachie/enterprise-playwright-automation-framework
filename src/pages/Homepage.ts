import { Locator, Page } from '@playwright/test';

export default class Homepage {
  readonly page: Page;
  readonly logo: Locator;
  readonly searchInput: Locator;
  readonly searchButton: Locator;
  readonly primaryNav: Locator;
  readonly heroBanner: Locator;
  readonly featuredSection: Locator;
  readonly footer: Locator;
  readonly acceptCookiesButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.logo = page.locator('header [data-test="logo"]');
    this.searchInput = page.locator('input[type="search"]');
    this.searchButton = page.locator('button[type="submit"]');
    this.primaryNav = page.locator('nav.primary-navigation');
    this.heroBanner = page.locator('[data-test="hero-banner"]');
    this.featuredSection = page.locator('[data-test="featured-products"]');
    this.footer = page.locator('footer');
    this.acceptCookiesButton = page.locator('[data-test="accept-cookies"]');
  }

  async goto() {
    await this.page.goto('/');
  }

  async acceptCookies() {
    if (await this.acceptCookiesButton.isVisible()) {
      await this.acceptCookiesButton.click();
    }
  }

  async searchFor(text: string) {
    await this.searchInput.fill(text);
    await this.searchButton.click();
  }

  async clickNavigationItem(label: string) {
    await this.primaryNav.locator(`text=${label}`).click();
  }

  async getHeroBannerText() {
    return this.heroBanner.textContent();
  }

  async getPageTitle() {
    return this.page.title();
  }

  async isFooterVisible() {
    return this.footer.isVisible();
  }
}
