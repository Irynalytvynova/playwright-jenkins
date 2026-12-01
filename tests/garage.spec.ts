import 'dotenv/config';
import { test, expect } from '@playwright/test';
import { BasePage } from './base.page';

const basicAuthUsername = process.env.QAUTO_BASIC_AUTH_USERNAME;
const basicAuthPassword = process.env.QAUTO_BASIC_AUTH_PASSWORD;

test.use({
  httpCredentials: {
    username: basicAuthUsername ?? '',
    password: basicAuthPassword ?? '',
  },
});

test.describe('Гараж', () => {
  test('отображает автомобиль Audi TT', async ({ page }) => {
    if (!basicAuthUsername || !basicAuthPassword) {
      throw new Error(
        'Set QAUTO_BASIC_AUTH_USERNAME and QAUTO_BASIC_AUTH_PASSWORD before running this test.',
      );
    }

    const basePage = new BasePage(page);
    await basePage.login();

    await expect(page.getByRole('heading', { name: 'Garage' })).toBeVisible();

    const audiTt = page.getByRole('list').getByRole('listitem').filter({ hasText: 'Audi TT' });
    await expect(audiTt).toHaveCount(1);
    await expect(audiTt).toContainText('Audi TT');
  });

  test('добавляет случайный автомобиль и проверяет его название и дату', async ({ page }) => {
    if (!basicAuthUsername || !basicAuthPassword) {
      throw new Error(
        'Set QAUTO_BASIC_AUTH_USERNAME and QAUTO_BASIC_AUTH_PASSWORD before running this test.',
      );
    }

    const basePage = new BasePage(page);
    await basePage.login();

    const carList = page.getByRole('list').getByRole('listitem');
    const initialCarCount = await carList.count();
    const existingCars = await carList.allTextContents();

    await page.getByRole('button', { name: 'Add car' }).click();

    const dialog = page.getByRole('dialog');
    const brandSelect = dialog.getByLabel('Brand');
    const modelSelect = dialog.getByLabel('Model');
    await expect(brandSelect).toBeEnabled();
    await expect(modelSelect).toBeEnabled();

    const brands = (await brandSelect.locator('option').allTextContents())
      .map((brand) => brand.trim())
      .filter(Boolean)
      .sort(() => Math.random() - 0.5);

    let selectedBrand = '';
    let selectedModel = '';

    for (const brand of brands) {
      await brandSelect.selectOption({ label: brand });
      await expect(modelSelect).toBeEnabled();
      const availableModels = (await modelSelect.locator('option').allTextContents())
        .map((model) => model.trim())
        .filter(Boolean)
        .filter((model) => !existingCars.some((car) => car.includes(`${brand} ${model}`)));

      if (availableModels.length > 0) {
        selectedBrand = brand;
        selectedModel = availableModels[Math.floor(Math.random() * availableModels.length)];
        break;
      }
    }

    if (!selectedBrand || !selectedModel) {
      throw new Error('No unused brand/model combination is available in the garage.');
    }

    await modelSelect.selectOption({ label: selectedModel });
    const carName = `${selectedBrand} ${selectedModel}`;
    const mileage = String(Math.floor(Math.random() * 1000) + 1);
    const today = await page.evaluate(() =>
      new Date().toLocaleDateString('en-GB').replace(/\//g, '.'),
    );

    await dialog.getByLabel('Mileage').fill(mileage);
    await dialog.getByRole('button', { name: 'Add', exact: true }).click();

    await expect(carList).toHaveCount(initialCarCount + 1);
    const addedCar = carList.filter({ hasText: carName });
    await expect(addedCar).toHaveCount(1);
    await expect(addedCar).toContainText(carName);
    await expect(addedCar).toContainText(today);
  });
});
