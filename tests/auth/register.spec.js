import { test, expect } from '@playwright/test';

const BASE_URL = 'https://kampusnote-api.budasuyasa.workers.dev';

test.beforeEach(async ({ page }) => {
    await page.goto(BASE_URL);
    await page.getByRole('button', { name: 'Daftar' }).click();
    await expect(page.locator('#reg-name')).toBeVisible();
});


//register dengan data valid
test('Register berhasil dengan data valid', async ({ page }) => {
    const email = `wika${Date.now()}@kampus.ac.id`;

    await page.locator('#reg-name').fill('wika');
    await page.locator('#reg-email').fill(email);
    await page.locator('#reg-password').fill('password123');

    await page.locator('#register-form button[type="submit"]').click();

    await expect(page.getByText(/berhasil/i)).toBeVisible();
});


//email sudah terdaftar
test('Register gagal dengan email sudah terdaftar', async ({ page }) => {
    await page.locator('#reg-name').fill('aman');
    await page.locator('#reg-email').fill('aman@kampus.ac.id');
    await page.locator('#reg-password').fill('password123');

    await page.locator('#register-form button[type="submit"]').click();

    await expect(page.getByText("Email sudah terdaftar")).toBeVisible();
});


//email tidak valid
test('Register gagal dengan format email tidak valid', async ({ page }) => {
    await page.locator('#reg-name').fill('wika');
    await page.locator('#reg-email').fill('wikacandra-kampus.ac.id');
    await page.locator('#reg-password').fill('password123');

    await page.locator('#register-form button[type="submit"]').click();

    const isValid = await page.locator('#reg-email')
        .evaluate(el => el.checkValidity());

    expect(isValid).toBe(false);
});


//field kosong
test('Register gagal dengan field kosong', async ({ page }) => {
    await page.locator('#register-form button[type="submit"]').click();

    const nameValid = await page.locator('#reg-name').evaluate(el => el.checkValidity());
    const emailValid = await page.locator('#reg-email').evaluate(el => el.checkValidity());
    const passValid = await page.locator('#reg-password').evaluate(el => el.checkValidity());

    expect(nameValid).toBe(false);
    expect(emailValid).toBe(false);
    expect(passValid).toBe(false);
});


//tanpa password
test('Register gagal tanpa password', async ({ page }) => {
    await page.locator('#reg-name').fill('wika');
    await page.locator('#reg-email').fill(`wika${Date.now()}@kampus.ac.id`);

    await page.locator('#register-form button[type="submit"]').click();

    const isValid = await page.locator('#reg-password')
        .evaluate(el => el.checkValidity());

    expect(isValid).toBe(false);
});
