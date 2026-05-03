import { test, expect } from '@playwright/test';

const BASE_URL = 'https://kampusnote-api.budasuyasa.workers.dev';

async function login(page) {
    await page.goto(BASE_URL);

    await page.locator('#login-email').fill('wikacandraA@kampus.ac.id');
    await page.locator('#login-password').fill('password123');
    await page.locator('#login-form button[type="submit"]').click();

    await expect(page.getByText('Catatan Saya')).toBeVisible();
}


async function openShare(page) {
    await page.locator('.note-card')
        .first()
        .getByRole('button', { name: 'Edit' })
        .click();

    await expect(page.getByRole('heading', { name: 'Edit Catatan' })).toBeVisible();

    await page.getByRole('button', { name: 'Bagikan' }).click();

    await expect(page.getByText('Bagikan Catatan')).toBeVisible();
}

test.beforeEach(async ({ page }) => {
    await login(page);
});


//share note
test('Share note berhasil', async ({ page }) => {
    await openShare(page);

    await page.locator('#share-email').fill('barubanget@kampus.ac.id');

    await page.locator('.modal, .dialog')
        .getByRole('button', { name: 'Bagikan' })
        .click();

    await expect(page.getByText('Catatan berhasil dibagikan!')).toBeVisible();
});


//share ke email kosong
test('Share gagal dengan email kosong', async ({ page }) => {
    await openShare(page);

    await page.locator('#share-email').fill('');

    await page.locator('.modal, .dialog')
        .getByRole('button', { name: 'Bagikan' })
        .click();

    await expect(page.getByText('Email penerima harus diisi')).toBeVisible();
});


