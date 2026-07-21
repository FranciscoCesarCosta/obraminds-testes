import { test, expect } from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config();


test('login', async ({ page }) => {
    await page.goto('https://demo.obraminds.com/login');
    await page.getByRole('textbox', { name: 'E-mail' }).click();
    await page.getByRole('textbox', { name: 'E-mail' }).fill(process.env.QA_EMAIL!);
    await page.getByRole('textbox', { name: 'Senha' }).click();
    await page.getByRole('textbox', { name: 'Senha' }).fill(process.env.QA_PASSWORD!);
    await page.getByRole('button', { name: 'Entrar' }).click();
    await expect(page.getByText('Dashboard')).toBeVisible();
});

test('Testar o teste', async ({ page }) => {
    await page.goto('https://demo.obraminds.com/login');
    await page.getByRole('textbox', { name: 'E-mail' }).click();
    await page.getByRole('textbox', { name: 'E-mail' }).fill(process.env.QA_EMAIL!);
    await page.getByRole('textbox', { name: 'Senha' }).click();
    await page.getByRole('textbox', { name: 'Senha' }).fill(process.env.QA_PASSWORD!);
    await page.getByRole('button', { name: 'Entrar' }).click();
    await expect(page.getByText('Dashboardxx')).toBeVisible();
});

test('Senha errada', async ({ page }) => {
    await page.goto('https://demo.obraminds.com/login');
    await page.getByRole('textbox', { name: 'E-mail' }).click();
    await page.getByRole('textbox', { name: 'E-mail' }).fill(process.env.QA_EMAIL!);
    await page.getByRole('textbox', { name: 'Senha' }).click();
    await page.getByRole('textbox', { name: 'Senha' }).fill('122345');
    await page.getByRole('button', { name: 'Entrar' }).click();
    await expect(page.getByText('Dashboard')).toBeVisible();
});

test('Senha vazia', async ({ page }) => {
    await page.goto('https://demo.obraminds.com/login');
    await page.getByRole('textbox', { name: 'E-mail' }).click();
    await page.getByRole('textbox', { name: 'E-mail' }).fill(process.env.QA_EMAIL!);
    await page.getByRole('textbox', { name: 'Senha' }).click();
    await page.getByRole('textbox', { name: 'Senha' }).fill('');
    await page.getByRole('button', { name: 'Entrar' }).click();
    await expect(page.getByText('Dashboard')).toBeVisible();
});

test('E-mail vazio', async ({ page }) => {
    await page.goto('https://demo.obraminds.com/login');
    await page.getByRole('textbox', { name: 'E-mail' }).click();
    await page.getByRole('textbox', { name: 'E-mail' }).fill('');
    await page.getByRole('textbox', { name: 'Senha' }).click();
    await page.getByRole('textbox', { name: 'Senha' }).fill(process.env.QA_PASSWORD!);
    await page.getByRole('button', { name: 'Entrar' }).click();
    await expect(page.getByText('Dashboard')).toBeVisible();
});

test('E-mail inválido ', async ({ page }) => {
    await page.goto('https://demo.obraminds.com/login');
    await page.getByRole('textbox', { name: 'E-mail' }).click();
    await page.getByRole('textbox', { name: 'E-mail' }).fill('qaaoraminds.com');
    await page.getByRole('textbox', { name: 'Senha' }).click();
    await page.getByRole('textbox', { name: 'Senha' }).fill(process.env.QA_PASSWORD!);
    await page.getByRole('button', { name: 'Entrar' }).click();
    await expect(page.getByText('Dashboard')).toBeVisible();
});