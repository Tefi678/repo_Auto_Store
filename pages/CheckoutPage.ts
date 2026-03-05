import { BasePage } from './BasePage';

export class CheckoutPage extends BasePage {
    private readonly modalProceedBtn = 'div.cart-content-btn a.btn-primary';
    private readonly summaryProceedBtn = '.cart-detailed-actions a';

    async iniciarCheckout() {
        await this.page.click(this.modalProceedBtn);
        await this.page.click(this.summaryProceedBtn);
    }

    async llenarDireccion(calle: string, ciudad: string, zip: string) {
        await this.page.fill('input[name="address1"]', calle);
        await this.page.fill('input[name="city"]', ciudad);
        await this.page.selectOption('select[name="id_state"]', { label: 'Alabama' });
        await this.page.fill('input[name="postcode"]', zip);
        await this.page.click('button[name="confirm-addresses"]');
    }

    async finalizarPedido() {
        await this.page.click('button[name="confirmDeliveryOption"]');
        await this.page.check('#payment-option-1');
        await this.page.check('#conditions_to_approve\\[terms-and-conditions\\]');
        await this.page.click('#payment-confirmation button');
    }
}