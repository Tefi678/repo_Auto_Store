import { test, expect } from '@playwright/test';
import { AuthPage } from '../pages/AuthPage';
import { ProductPage } from '../pages/ProductPage';
import { CheckoutPage } from '../pages/CheckOutPage';

test('Flujo Completo', async ({ page }) => {
    // IMPORTANTE: Pasar 'page' en el constructor
    const auth = new AuthPage(page);
    const product = new ProductPage(page);
    const checkout = new CheckoutPage(page);

    await page.goto('https://teststore.automationtesting.co.uk/index.php');
    await auth.iniciarRegistro();
    await auth.completarFormulario('Gabo', 'Tester', 'Password123!');
    
    await product.irAAccesorios();
    await product.agregarProductoConCantidad('5');
    
    await checkout.iniciarCheckout();
    await checkout.llenarDireccion('Calle 123', 'Miami', '33101');
    await checkout.finalizarPedido();

    await expect(page.locator('.h1.card-title')).toContainText('YOUR ORDER IS CONFIRMED');
});