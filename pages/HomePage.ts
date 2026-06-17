import { Page, Locator } from '@playwright/test';

export class HomePage {
  readonly page: Page;
  readonly navLinks: Locator;
  readonly logo: Locator;

  constructor(page: Page) {
    this.page = page;
    this.navLinks = page.locator('a[href]');
    this.logo = page.locator('a.logo, img[alt*="logo"], .logo');
  }

  async navigate() {
    await this.page.goto('https://www.restaurantware.com', {
      waitUntil: 'domcontentloaded',
      timeout: 60000
    });
  }

  async getAllLinks(): Promise<{ text: string; href: string }[]> {
  return await this.page.$$eval('a[href]', (anchors) =>
    anchors
      .map((anchor) => ({
        text: anchor.textContent?.trim() || 'No Text',
        href: (anchor as HTMLAnchorElement).href,
      }))
      .filter(
        (link) =>
          link.href &&
          !link.href.startsWith('javascript:') &&
          !link.href.startsWith('mailto:') &&
          !link.href.startsWith('tel:') &&
          link.href !== '#'
      )
  );
}
}

