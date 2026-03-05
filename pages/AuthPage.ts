import { BasePage } from './BasePage';

export class AuthPage extends BasePage {
    private readonly signInLink = '.user-info a';
    private readonly createAccountLink = '[data-link-action="display-register-form"]';
    private readonly firstNameInput = 'input[name="firstname"]';
    private readonly lastNameInput = 'input[name="lastname"]';
    private readonly emailInput = 'input[name="email"]';
    private readonly passwordInput = 'input[name="password"]';
    private readonly saveButton = 'button[data-link-action="save-customer"]';

    async iniciarRegistro() {
        await this.page.click(this.signInLink);
        await this.page.click(this.createAccountLink);
    }

    async completarFormulario(nombre: string, apellido: string, pass: string) {
        const emailAleatorio = `tester${Date.now()}@test.com`;
        await this.page.fill(this.firstNameInput, nombre);
        await this.page.fill(this.lastNameInput, apellido);
        await this.page.fill(this.emailInput, emailAleatorio);
        await this.page.fill(this.passwordInput, pass);

        const checkboxes = this.page.locator('input[type="checkbox"]');
        const count = await checkboxes.count();
        for (let i = 0; i < count; i++) {
            await checkboxes.nth(i).check({ force: true });
        }
        await this.page.click(this.saveButton);
    }
}