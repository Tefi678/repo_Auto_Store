import { test, expect } from '@playwright/test';
import { AuthPage } from '../pages/AuthPage';
import { ProductPage } from '../pages/ProductPage';
import { CheckoutPage } from '../pages/CheckOutPage';

test('Flujo de compra completo 21 pasos', async ({ page }) => {
    const auth = new AuthPage(page);
    const product = new ProductPage(page);
    const checkout = new CheckoutPage(page);

    // 1. Ir a la URL
    await page.goto('https://teststore.automationtesting.co.uk/index.php');

    // 2-5. Registro
    await auth.iniciarRegistro();
    await auth.completarFormulario('Gabo', 'Tester', 'Password123!');

    // 6. Verificar nombre de usuario
    await expect(page.locator('.account span')).toHaveText('Gabo Tester');

    // 7-10. Selección y cantidad
    await product.seleccionarAccesorios();
    await product.agregarProducto('5');

    // 11. Verificar carrito
    await product.verificarCarrito();

    // 12-13. Proceder al checkout (dos veces)
    await checkout.iniciarCheckout();

    // 14-15. Formulario y continue
    await checkout.llenarFormularioDireccion('Calle Falsa 123', 'Miami', '33101');

    // 16-17. Continue (Envío) - Playwright lo hace en el método siguiente
    // 18-20. Pago, checkbox y place order
    await checkout.confirmarEnvioYPago();

    // 21. Validar texto "Your order is confirmed"
    const confirmMsg = page.locator('.h1.card-title');
    await expect(confirmMsg).toContainText('Your order is confirmed', { ignoreCase: true });
});