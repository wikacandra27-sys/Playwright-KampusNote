import { test, expect } from '@playwright/test';

const BASE_URL = 'https://kampusnote-api.budasuyasa.workers.dev';

test.beforeEach(async ({ page }) => {
    await page.goto(BASE_URL);

    await page.locator('#login-email').fill('wikacandraA@kampus.ac.id');
    await page.locator('#login-password').fill('password123');
    await page.locator('#login-form button[type="submit"]').click();

    await expect(page.getByText('Catatan Saya')).toBeVisible({ timeout: 10000 });
});


// delete note
test('Hapus catatan berhasil', async ({ page }) => {

    const notes = page.locator('.note-card');
    const countBefore = await notes.count();

    const firstNote = notes.first();
    await expect(firstNote).toBeVisible();

    const noteText = await firstNote.textContent();

    await firstNote.getByRole('button', { name: 'Hapus' }).click();
    await page.getByRole('button', { name: /ya|hapus/i }).click();

    await expect(page.getByText(/berhasil dihapus/i)).toBeVisible();

    await expect(notes).toHaveCount(countBefore - 1);

    await expect(page.getByText(noteText)).not.toBeVisible();
});