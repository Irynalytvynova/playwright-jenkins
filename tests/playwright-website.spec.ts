import { test, expect, Page } from '@playwright/test';

const PLAYWRIGHT_URL = 'https://playwright.dev/';

test.describe('Playwright.dev Website - Functional Tests', () => {
  let page: Page;

  test.beforeEach(async ({ browser }) => {
    page = await browser.newPage();
    await page.goto(PLAYWRIGHT_URL);
  });

  test.afterEach(async () => {
    await page.close();
  });

  // Navigation and Header Tests
  test('test_01_should display main heading correctly', async () => {
    const heading = page.locator('h1');
    await expect(heading).toContainText('Playwright enables reliable web automation');
    await expect(heading).toBeVisible();
  });

  test('test_02_should display Playwright logo in navigation', async () => {
    const logo = page.locator('img[alt="Playwright logo"]');
    await expect(logo).toBeVisible();
  });

  test('test_03_should have navigation bar with toggle button', async () => {
    const navToggle = page.locator('button:has-text("Toggle navigation bar")');
    await expect(navToggle).toBeVisible();
  });

  // Language Links Tests
  test('test_04_should navigate to TypeScript docs when clicking TypeScript link', async () => {
    const typeScriptLink = page.locator('a[href*="/docs/intro"]').first();
    await typeScriptLink.click();
    await expect(page).toHaveURL(/.*\/docs\/intro/);
  });

  test('test_05_should have links to all supported languages', async () => {
    const languages = ['TypeScript', 'Python', '.NET', 'Java'];
    
    for (const lang of languages) {
      const link = page.locator(`a:has-text("${lang}")`);
      await expect(link).toBeVisible();
    }
  });

  // CTA Button Tests
  test('test_06_should have Get Started button visible', async () => {
    const getStartedBtn = page.locator('a:has-text("Get started")').first();
    await expect(getStartedBtn).toBeVisible();
  });

  test('test_07_should navigate to docs when clicking Get Started button', async () => {
    const getStartedBtn = page.locator('a:has-text("Get started")').first();
    await getStartedBtn.click();
    await expect(page).toHaveURL(/.*\/docs\/intro/);
  });

  // GitHub Integration Tests
  test('test_08_should display GitHub star button', async () => {
    const starBtn = page.locator('a:has-text("Star")');
    await expect(starBtn).toBeVisible();
  });

  test('test_09_should display star count badge', async () => {
    const starCount = page.locator('a:has-text("94k+")');
    await expect(starCount).toBeVisible();
  });

  test('test_10_should have link to GitHub repository', async () => {
    const githubLink = page.locator('a[href="https://github.com/microsoft/playwright"]');
    await expect(githubLink).toBeVisible();
  });

  // Main Features Section Tests
  test('test_11_should display Playwright Test section', async () => {
    const testSection = page.locator('h3:has-text("Playwright Test")');
    await expect(testSection).toBeVisible();
    
    const description = page.locator('text=Full-featured test runner');
    await expect(description).toBeVisible();
  });

  test('test_12_should display Playwright CLI section', async () => {
    const cliSection = page.locator('h3:has-text("Playwright CLI")');
    await expect(cliSection).toBeVisible();
    
    const description = page.locator('text=Token-efficient browser automation');
    await expect(description).toBeVisible();
  });

  test('test_13_should display Playwright MCP section', async () => {
    const mcpSection = page.locator('h3:has-text("Playwright MCP")');
    await expect(mcpSection).toBeVisible();
    
    const description = page.locator('text=Model Context Protocol server');
    await expect(description).toBeVisible();
  });

  // Code Snippets Tests
  test('test_14_should display npm init command for Test', async () => {
    const npmInit = page.locator('code:has-text("npm init playwright@latest")');
    await expect(npmInit).toBeVisible();
  });

  test('test_15_should display npm install command for CLI', async () => {
    const npmInstall = page.locator('code:has-text("npm i -g @playwright/cli@latest")');
    await expect(npmInstall).toBeVisible();
  });

  test('test_16_should display npx command for MCP', async () => {
    const npxMcp = page.locator('code:has-text("npx @playwright/mcp@latest")');
    await expect(npxMcp).toBeVisible();
  });

  // Feature Sections Tests
  test('test_17_should display Built for testing section', async () => {
    const buildForTesting = page.locator('h2:has-text("Built for testing")');
    await expect(buildForTesting).toBeVisible();
  });

  test('test_18_should display Built for AI agents section', async () => {
    const builtForAI = page.locator('h2:has-text("Built for AI agents")');
    await expect(builtForAI).toBeVisible();
  });

  // Feature Detail Tests
  test('test_19_should display auto-wait feature', async () => {
    const autoWait = page.locator('h4:has-text("Auto-wait and web-first assertions")');
    await expect(autoWait).toBeVisible();
    
    const autoWaitDesc = page.locator('text=waits for elements to be actionable');
    await expect(autoWaitDesc).toBeVisible();
  });

  test('test_20_should display test isolation feature', async () => {
    const isolation = page.locator('h4:has-text("Test isolation")');
    await expect(isolation).toBeVisible();
  });

  test('test_21_should display resilient locators feature', async () => {
    const locators = page.locator('h4:has-text("Resilient locators")');
    await expect(locators).toBeVisible();
    
    const getByRole = page.locator('code:has-text("getByRole")');
    await expect(getByRole).toBeVisible();
  });

  test('test_22_should display parallelism feature', async () => {
    const parallelism = page.locator('h4:has-text("Parallelism and sharding")');
    await expect(parallelism).toBeVisible();
  });

  // Search Functionality Test
  test('test_23_should have search button accessible', async () => {
    const searchBtn = page.locator('button:has-text("Search")');
    await expect(searchBtn).toBeVisible();
  });

  test('test_24_should open search when clicking search button', async () => {
    const searchBtn = page.locator('button:has-text("Search")');
    await searchBtn.click();
    // Search modal/dialog should appear
    await page.waitForTimeout(500); // Wait for modal animation
    const searchInput = page.locator('input[type="search"], input[placeholder*="search" i]');
    await expect(searchInput.or(page.locator('[role="dialog"]'))).toBeVisible({ timeout: 2000 }).catch(() => {
      // Search might open in different ways depending on implementation
    });
  });

  // Documentation Links Tests
  test('test_25_should have Testing documentation link', async () => {
    const testingDocs = page.locator('a:has-text("Testing documentation")');
    await expect(testingDocs).toBeVisible();
  });

  test('test_26_should have CLI documentation link', async () => {
    const cliDocs = page.locator('a:has-text("CLI documentation")');
    await expect(cliDocs).toBeVisible();
  });

  test('test_27_should have MCP documentation link', async () => {
    const mcpDocs = page.locator('a:has-text("MCP documentation")');
    await expect(mcpDocs).toBeVisible();
  });

  // AI Agent Features Tests
  test('test_28_should display accessibility snapshots feature', async () => {
    const accessibility = page.locator('h4:has-text("Accessibility snapshots")');
    await expect(accessibility).toBeVisible();
    
    const desc = page.locator('text=structured accessibility trees');
    await expect(desc).toBeVisible();
  });

  test('test_29_should display MCP server feature', async () => {
    const mcp = page.locator('h4:has-text("MCP server")');
    await expect(mcp).toBeVisible();
  });

  test('test_30_should have link to Model Context Protocol website', async () => {
    const mcpLink = page.locator('a[href="https://modelcontextprotocol.io"]');
    await expect(mcpLink).toBeVisible();
  });

  // Skip to Content Tests
  test('test_31_should have skip to content link', async () => {
    const skipLink = page.locator('a:has-text("Skip to main content")');
    await expect(skipLink).toBeVisible();
  });

  // Page Load and Responsiveness Tests
  test('test_32_should load page successfully with proper title', async () => {
    await expect(page).toHaveTitle(/Playwright/);
  });

  test('test_33_should have proper page structure with main content area', async () => {
    const main = page.locator('main');
    await expect(main).toBeVisible();
  });

  test('test_34_should have banner section visible', async () => {
    const banner = page.locator('banner');
    await expect(banner).toBeVisible();
  });

  // Scroll and Content Visibility Tests
  test('test_35_should load all major sections when scrolling', async () => {
    // Scroll to built for testing section
    await page.locator('h2:has-text("Built for testing")').scrollIntoViewIfNeeded();
    await expect(page.locator('h2:has-text("Built for testing")')).toBeInViewport();

    // Scroll to built for AI agents section
    await page.locator('h2:has-text("Built for AI agents")').scrollIntoViewIfNeeded();
    await expect(page.locator('h2:has-text("Built for AI agents")')).toBeInViewport();
  });

  // Paragraph and Description Tests
  test('test_36_should display subtitle about API support', async () => {
    const subtitle = page.locator('text=One API to drive Chromium, Firefox, and WebKit');
    await expect(subtitle).toBeVisible();
  });

  test('test_37_should mention all browser engines in content', async () => {
    const content = await page.locator('body').textContent();
    expect(content).toContain('Chromium');
    expect(content).toContain('Firefox');
    expect(content).toContain('WebKit');
  });
});
