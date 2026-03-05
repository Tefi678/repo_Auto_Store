import { BasePage } from './BasePage';

export class CheckoutPage extends BasePage {
    // Selectores precisos de la tienda
    private readonly modalProceedBtn = '.cart-content-btn a.btn-primary'; 
    private readonly summaryProceedBtn = '.cart-detailed-actions a.btn-primary';

    async iniciarCheckout() {
        // Paso 12: Click en Proceed to checkout (del modal)
        const modalBtn = this.page.locator(this.modalProceedBtn);
        await modalBtn.waitFor({ state: 'visible', timeout: 10000 });
        await modalBtn.click();

        // Paso 13: Click en Proceed to checkout (de la página del carrito)
        const summaryBtn = this.page.locator(this.summaryProceedBtn);
        await summaryBtn.waitFor({ state: 'visible' });
        await summaryBtn.click();
    }

    async llenarFormularioDireccion(calle: string, ciudad: string, zip: string) {
        // Paso 14: Llenar formulario
        await this.page.fill('input[name="address1"]', calle);
        await this.page.fill('input[name="city"]', ciudad);
        await this.page.selectOption('select[name="id_state"]', { index: 1 });
        await this.page.fill('input[name="postcode"]', zip);
        // Paso 15: Click en continue (direcciones)
        await this.page.click('button[name="confirm-addresses"]');
    }

    async confirmarEnvioYPago() {
        // Paso 16: Click en continue (envío)
        await this.page.click('button[name="confirmDeliveryOption"]');
        
        // Paso 18: Seleccionar pay by check
        await this.page.check('#payment-option-1');
        
        // Paso 19: Click en el checkbox de términos
        await this.page.check('#conditions_to_approve\\[terms-and-conditions\\]');
        
        // Paso 20: Click en place order
        await this.page.click('#payment-confirmation button');
    }
}