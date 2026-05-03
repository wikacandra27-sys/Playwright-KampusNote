import { test, expect } from '@playwright/test';

const BASE_URL = 'https://kampusnote-api.budasuyasa.workers.dev';

test.beforeEach(async ({ page }) => {
    await page.goto(BASE_URL);
});

// Login dengan data valid
test('Login berhasil dengan email dan password valid', async ({ page }) => {
    await page.fill('#login-email', 'wikacandraA@kampus.ac.id');
    await page.fill('#login-password', 'password123');
    await page.click('#login-form button[type="submit"]');

    await expect(page.getByText('Catatan Saya')).toBeVisible();
});


//email tidak terdaftar
test('Login gagal dengan email tidak terdaftar', async ({ page }) => {
    await page.fill('#login-email', 'emailbarulagi@kampus.ac.id');
    await page.fill('#login-password', 'password123');
    await page.click('#login-form button[type="submit"]');

    await expect(page.getByText('User tidak ditemukan')).toBeVisible();
});


//password salah
test('Login gagal dengan password salah', async ({ page }) => {
    await page.fill('#login-email', 'wikacandraA@kampus.ac.id');
    await page.fill('#login-password', 'passwordsalahbjir');
    await page.click('#login-form button[type="submit"]');

    await expect(page.getByText('Password salah')).toBeVisible();
});


//login tanpa email
test('Login gagal tanpa email', async ({ page }) => {
    await page.fill('#login-password', 'password123');
    await page.click('#login-form button[type="submit"]');

    const isValid = await page.locator('#login-email')
        .evaluate(el => el.checkValidity());

    expect(isValid).toBe(false);
});


//login tanpa password
test('Login gagal tanpa password', async ({ page }) => {
    await page.fill('#login-email', 'wikacandra@kampus.ac.id');
    await page.click('#login-form button[type="submit"]');

    const isValid = await page.locator('#login-password')
        .evaluate(el => el.checkValidity());

    expect(isValid).toBe(false);
});


//login email tidak valid
test('Login gagal dengan format email tidak valid', async ({ page }) => {
    await page.fill('#login-email', 'wikacandrakampus.ac.id');
    await page.fill('#login-password', 'password123');
    await page.click('#login-form button[type="submit"]');

    const isValid = await page.locator('#login-email')
        .evaluate(el => el.checkValidity());

    expect(isValid).toBe(false);
});