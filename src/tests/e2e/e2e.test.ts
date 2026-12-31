import { test, expect } from '@playwright/test';

test.describe('Contact Form', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/uplink');
  });

  test('should submit a valid message', async ({ page }) => {
    await page.getByLabel('name').fill('john doe');
    await page.getByLabel('email').fill('johndoe@mail.com');
    await page
      .getByLabel('message')
      .fill('Hey, I want to hire you as a fullstack & ai engineer');
    await page.getByRole('button', { name: 'Submit' }).click();

    await expect(page.getByText('Your message has reached me!')).toBeVisible();
  });
});
