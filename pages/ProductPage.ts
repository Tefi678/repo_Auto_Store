import { BasePage } from './BasePage';

export class ProductPage extends BasePage {
    private readonly accessoriesTab = '#category-6';
    private readonly firstProduct = '.product-miniature';
    private readonly quantityInput = '#quantity_wanted';
    private readonly addBtn = '.add-to-cart';

    async irAAccesorios() {
        await this.page.click(this.accessoriesTab);
    }

    async agregarProductoConCantidad(qty: string) {
        await this.page.locator(this.firstProduct).first().click();
        await this.page.fill(this.quantityInput, qty);
        await this.page.click(this.addBtn);
        await this.page.waitForSelector('#myModalLabel');
    }
}