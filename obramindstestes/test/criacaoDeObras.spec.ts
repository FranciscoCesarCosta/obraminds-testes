import { test, expect } from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config();
const nomeObra = `Obra Teste ${Date.now()}`;
test.beforeEach(async ({ page }) => {
    await page.goto('https://demo.obraminds.com/login');
    await page.getByRole('textbox', { name: 'E-mail' }).click();
    await page.getByRole('textbox', { name: 'E-mail' }).fill(process.env.QA_EMAIL!);
    await page.getByRole('textbox', { name: 'Senha' }).click();
    await page.getByRole('textbox', { name: 'Senha' }).fill(process.env.QA_PASSWORD!);
    await page.getByRole('button', { name: 'Entrar' }).click();
});

test('criação de obras', async ({ page }) => {
    await page.getByRole('button', { name: 'Abrir menu' }).click();
    await page.getByRole('link', { name: 'Obras' }).click();
    await page.getByRole('button', { name: 'Nova Obra' }).click();
    await page.getByRole('textbox', { name: 'Ex: Edifício Central' }).fill(nomeObra);
    await page.getByRole('textbox', { name: 'Nome do cliente' }).click();
    await page.getByRole('textbox', { name: 'Nome do cliente' }).fill('Teste');
    await page.getByRole('textbox', { name: 'Endereço completo' }).click();
    await page.getByRole('textbox', { name: 'Endereço completo' }).fill('teste');
    await page.getByRole('textbox', { name: 'Cidade' }).click();
    await page.getByRole('textbox', { name: 'Cidade' }).fill('teste');
    await page.getByRole('textbox', { name: 'UF' }).click();
    await page.getByRole('textbox', { name: 'UF' }).fill('te');
    await page.getByRole('textbox').nth(5).fill('2026-06-26');
    await page.locator('input[type="date"]').nth(1).fill('2026-09-16');
    await page.getByRole('button', { name: 'Cadastrar Obra' }).click();
    await expect(page.getByText('Obra criada!').first()).toBeVisible();
});

test.afterEach(async ({ page }) => {
    const card = page.locator('div')
        .filter({ hasText: nomeObra })
        .filter({ has: page.locator('button[aria-haspopup="menu"]') })
        .last();

    await card.locator('button[aria-haspopup="menu"]').last().click();
    await page.getByRole('menuitem', { name: 'Arquivar' }).click();
    await page.getByRole('button', { name: 'Arquivar' }).click();
    await expect(page.getByText('Obra arquivada!').first()).toBeVisible();
    await page.getByRole('button', { name: 'Abrir menu' }).click();
    await page.getByRole('button', { name: 'Sair' }).click();
})

