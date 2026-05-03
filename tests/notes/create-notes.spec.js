import { test, expect } from '@playwright/test';

const BASE_URL = 'https://kampusnote-api.budasuyasa.workers.dev';

async function login(page) {
    await page.goto(BASE_URL);

    await page.locator('#login-email').fill('wikacandraA@kampus.ac.id');
    await page.locator('#login-password').fill('password123');
    await page.locator('#login-form button[type="submit"]').click();
    await expect(page.getByText('Catatan Saya')).toBeVisible();
}

async function openCreateNote(page) {
    await page.getByRole('button', { name: 'Catatan Baru' }).click();
    await expect(page.locator('#note-title')).toBeVisible();
}


//create note dengan data valid
test('Create note berhasil dengan data valid', async ({ page }) => {
    await login(page);
    await openCreateNote(page);

    await page.locator('#note-title').fill('belajar bjir');
    await page.locator('#note-category').selectOption('Basis Data');
    await page.locator('#note-date').fill('2026-05-01');
    await page.locator('#note-content').fill('inget belajar buat kuis');

    await page.locator('#save-btn').click();

    await expect(page.getByText('Catatan berhasil disimpan')).toBeVisible();
});


//title kosong
test('Create note gagal karena title kosong', async ({ page }) => {
    await login(page);
    await openCreateNote(page);

    await page.locator('#note-category').selectOption('Lainnya');
    await page.locator('#note-date').fill('2026-05-01');
    await page.locator('#note-content').fill('note kosong');

    await page.locator('#save-btn').click();

    const isValid = await page.locator('#note-title')
        .evaluate(el => el.checkValidity());

    expect(isValid).toBe(false);
});


