import { Page } from '@playwright/test';

// Asegúrate de que tenga la palabra 'export' al principio
export class BasePage {
    protected page: Page;

    constructor(page: Page) {
        this.page = page;
    }
}