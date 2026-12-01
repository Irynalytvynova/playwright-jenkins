import { test, expect } from '@playwright/test';

test.describe('тесты главной страницы', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://playwright.dev/');
  });
  test('test', async ({ page }) => {
    await page.goto('https://playwright.dev/');
    await expect(page.getByRole('link', { name: 'Playwright logo Playwright' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Docs' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'API' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Node.js' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'GitHub repository' })).toBeVisible();
    await expect(page.getByLabel('Discord server')).toBeVisible();
    await expect(page.getByLabel('Switch between dark and light')).toBeVisible();
  });

  test('test_02', async ({ page }) => {
    await expect(page.getByLabel('Main', { exact: true }).locator('b')).toContainText('Playwright');

    await expect(page.getByLabel('Main', { exact: true })).toContainText('Docs');
    await expect(page.getByLabel('Main', { exact: true })).toContainText('MCP');
    await expect(page.getByLabel('Main', { exact: true })).toContainText('CLI');
    await expect(page.getByLabel('Main', { exact: true })).toContainText('API');
  });
});
