import { test, expect } from '@playwright/test';

const BASE_URL = 'https://kampusnote-api.budasuyasa.workers.dev';

async function login(page) {
    await page.goto(BASE_URL);

    await page.locator('#login-email').fill('wikacandraA@kampus.ac.id');
    await page.locator('#login-password').fill('password123');
    await page.locator('#login-form button[type="submit"]').click();

    await expect(page.getByText('Catatan Saya')).toBeVisible();
}


async function openProfile(page) {
    await page.waitForSelector('button:has-text("Profil")');

    await page.getByRole('button', { name: 'Profil' }).click();

    await expect(page.getByText('Profil Saya')).toBeVisible();
    await expect(page.locator('#profile-name')).toBeVisible();
}


test.beforeEach(async ({ page }) => {
    await login(page);
    await openProfile(page);
});


//menampilkan profile
test('Menampilkan profile user', async ({ page }) => {
    await expect(page.locator('#profile-name')).toBeVisible();
});


//update dengan data valid
test('Update profile dengan data valid', async ({ page }) => {
    const newName = `wika_${Date.now()}`;

    await page.locator('#profile-name').fill(newName);
    await page.getByRole('button', { name: 'Simpan Perubahan' }).click();

    await expect(page.getByText('Profil berhasil diupdate!')).toBeVisible();
});

