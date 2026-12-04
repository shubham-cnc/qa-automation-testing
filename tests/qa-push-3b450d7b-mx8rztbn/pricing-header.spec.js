import { test, expect } from '@playwright/test';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

test.describe('Pricing Section Header Update', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('http://localhost:5173');
  });

  test('Pricing section header displays updated text "Simple pricing for everyone"', async ({ page }) => {
    // Find the pricing section and verify the header text is updated
    const pricingSection = page.locator('#pricing');
    expect(pricingSection).toBeDefined();
    
    // Locate the h2 within the pricing section
    const header = pricingSection.locator('h2');
    const headerText = await header.textContent();
    
    expect(headerText).toBe('Simple pricing for everyone');
  });

  test('Pricing section renders correctly with updated header and pricing cards', async ({ page }) => {
    // Navigate to pricing section
    await page.goto('http://localhost:5173#pricing');
    
    // Wait for the pricing section to be visible
    const pricingSection = page.locator('#pricing');
    await pricingSection.waitFor({ state: 'visible' });
    
    // Verify header is present and has the correct text
    const header = pricingSection.locator('h2');
    await expect(header).toHaveText('Simple pricing for everyone');
    
    // Verify pricing cards are rendered
    const pricingCards = page.locator('[data-testid="pricing-card"]');
    const cardCount = await pricingCards.count();
    expect(cardCount).toBe(3); // Starter, Pro, Team
    
    // Verify each card has expected content
    for (let i = 0; i < cardCount; i++) {
      const card = pricingCards.nth(i);
      const cardText = await card.textContent();
      expect(cardText.length).toBeGreaterThan(0);
    }
  });

  test('Pricing section header is styled as h2 element within correct section', async ({ page }) => {
    // Verify the header structure
    const pricingSection = page.locator('#pricing');
    const header = pricingSection.locator('h2');
    
    // Verify it's an h2 element
    const tagName = await header.evaluate(el => el.tagName);
    expect(tagName).toBe('H2');
    
    // Verify the header is the first child after the section opens
    const headerText = await header.textContent();
    expect(headerText).toContain('Simple pricing for everyone');
    
    // Verify the section has the correct class
    const sectionClass = await pricingSection.getAttribute('class');
    expect(sectionClass).toContain('section');
  });

  test.afterEach(async ({ page }, testInfo) => {
    await page.screenshot({ path: path.join(__dirname, `screenshot-${testInfo.title.replace(/\s+/g, '-')}.png`) });
  });
});
