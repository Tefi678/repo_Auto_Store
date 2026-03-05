import { BasePage } from './BasePage';
import { expect } from '@playwright/test';

export class ProductPage extends BasePage {
    private readonly accessoriesMenu = 'text=Accessories';
    private readonly firstProduct = '.product-miniature';
    private readonly quantityInput = '#quantity_wanted';
    private readonly addBtn = '.add-to-cart';

    async seleccionarAccesorios() {
        // Paso 7: Click en accesorios
        await this.page.click(this.accessoriesMenu);
    }

    async agregarProducto(cantidad: string) {
        // Paso 8: Click en un producto
        await this.page.locator(this.firstProduct).first().click();
        // Paso 9: Agregar cantidad 5
        await this.page.fill(this.quantityInput, cantidad);
        // Paso 10: Click en Add to Cart
        await this.page.click(this.addBtn);
    }

    async verificarCarrito() {
        // Paso 11: Verificar cantidad en el modal antes de seguir
        const modalQty = this.page.locator('.product-quantity strong');
        await modalQty.waitFor({ state: 'visible' });
        await expect(modalQty).toContainText('5');
    }
}