import { test, expect } from '@playwright/test';
import { HomePage } from '../../pages/HomePage';
import { checkLinkStatus } from '../../utils/linkChecker';

test.describe('🔥 Smoke Test - Restaurantware Homepage', () => {

  test('TC01 - Homepage should load successfully', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.navigate();

    await expect(page).toHaveTitle(/restaurantware/i);
    console.log('✅ Homepage loaded successfully');
    console.log('   Title:', await page.title());
  });

  test('TC02 - Homepage logo should be visible', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.navigate();

    const logo = page.locator('a.logo, img[alt*="logo"], .logo').first();
    await expect(logo).toBeVisible({ timeout: 10000 });
    console.log('✅ Logo is visible');
  });

  test('TC03 - All homepage links should be working (no broken links)', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.navigate();

    const links = await homePage.getAllLinks();
    console.log(`\n🔗 Total links found: ${links.length}`);

    const brokenLinks: { text: string; href: string; status: number | string }[] = [];
    const checkedLinks: { text: string; href: string; status: number | string; ok: boolean }[] = [];

    for (const link of links.slice(0, 50)) { // Check first 50 links
      const result = await checkLinkStatus(page, link.href);
      checkedLinks.push({ ...result, text: link.text });

      if (!result.ok) {
        brokenLinks.push({ text: link.text, href: result.href, status: result.status });
        console.log(`❌ BROKEN: [${link.text}] → ${result.href} (Status: ${result.status})`);
      } else {
        console.log(`✅ OK (${result.status}): [${link.text}] → ${result.href}`);
      }
    }

    console.log('\n📊 Summary:');
    console.log(`   Total checked : ${checkedLinks.length}`);
    console.log(`   Working links : ${checkedLinks.filter(l => l.ok).length}`);
    console.log(`   Broken links  : ${brokenLinks.length}`);

    if (brokenLinks.length > 0) {
      console.log('\n🚨 Broken Links List:');
      brokenLinks.forEach(l => {
        console.log(`   - [${l.text}] ${l.href} → Status: ${l.status}`);
      });
    }

    expect(brokenLinks.length).toBe(0);
  });

  test('TC04 - Navigation menu links should be visible', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.navigate();

    const navLinks = page.locator('nav a, header a');
    const count = await navLinks.count();
    console.log(`✅ Navigation links found: ${count}`);

    expect(count).toBeGreaterThan(0);
  });

});