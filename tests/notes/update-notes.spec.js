import { test, expect } from '@playwright/test';

const BASE_URL = 'https://kampusnote-api.budasuyasa.workers.dev';

async function login(page) {
    await page.goto(BASE_URL);

    await page.locator('#login-email').fill('wikacandraA@kampus.ac.id');
    await page.locator('#login-password').fill('password123');
    await page.locator('#login-form button[type="submit"]').click();

    await expect(page.getByText('Catatan Saya')).toBeVisible();
}


async function openEditNote(page) {
    await expect(page.getByText('Catatan Saya')).toBeVisible();
    await page.getByRole('button', { name: 'Edit' }).first().click();
    await expect(page.locator('#note-title')).toBeVisible();
}


//update dengan data valid
test('Update note berhasil dengan data valid', async ({ page }) => {
    await login(page);
    await openEditNote(page);

    await page.locator('#note-title').fill('update grocery list!!');
    await page.locator('#note-content').fill('-bawang\n-ayam\n-beras');
    await page.locator('#note-category').selectOption('Lainnya');
    await page.locator('#note-date').fill('2026-05-02');

    await page.locator('#save-btn').click();

    await expect(page.getByText('Catatan berhasil disimpan')).toBeVisible();
});

//update title kosong
test('Update note gagal karena title kosong', async ({ page }) => {
    await login(page);
    await openEditNote(page);

    await page.locator('#note-title').fill('');
    await page.locator('#note-content').fill('update content');

    await page.locator('#save-btn').click();

    const message = await page.locator('#note-title')
        .evaluate(el => el.validationMessage);

    expect(message).toMatch(/fill out this field|Harap isi bidang ini/i);
});