import { expect, type Page } from '@playwright/test';

export class BasePage {
  constructor(private readonly page: Page) {}

  async login(): Promise<void> {
    const email = process.env.QAUTO_EMAIL;
    const password = process.env.QAUTO_PASSWORD;

    if (!email || !password) {
      throw new Error('Set QAUTO_EMAIL and QAUTO_PASSWORD before running this test.');
    }

    await this.page.goto('https://qauto.forstudy.space/');
    await this.page.getByRole('button', { name: 'Sign In' }).click();
    await this.page.getByRole('textbox', { name: 'Email' }).fill(email);
    await this.page.getByRole('textbox', { name: 'Password' }).fill(password);
    await this.page.getByRole('button', { name: 'Login' }).click();

    await expect(this.page).toHaveURL(/\/panel\/garage/);
  }
}
