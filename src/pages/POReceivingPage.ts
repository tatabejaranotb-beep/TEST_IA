import { Page, Locator, expect, FrameLocator } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * ════════════════════════════════════════════════════════════
 * PO RECEIVING PAGE - Módulo Inventory & Receiving
 * ════════════════════════════════════════════════════════════
 * 
 * 🎯 PROPÓSITO:
 * Encapsula la lógica de recepción de Purchase Orders en el módulo
 * Inventory → Flowers → PO Receiving
 * 
 * 🔧 IFRAMES:
 * - IFRAME_LEFT: //iframe[@id='left_page1'] (menú lateral)
 * - IFRAME_CENTER: //iframe[@id='center_page'] (contenido principal)
 * 
 * 📋 FUNCIONALIDADES:
 * 1. Navegación al módulo PO Receiving
 * 2. Búsqueda de PO por número
 * 3. Proceso de recepción (Receive → Autofill → Print → Save)
 * 4. Validaciones de éxito y marca de agua
 * 
 * ════════════════════════════════════════════════════════════
 */
export class POReceivingPage extends BasePage {
  // ═══════════════════════════════════════════════════════════
  // IFRAMES
  // ═══════════════════════════════════════════════════════════
  private get leftIframe(): FrameLocator {
    return this.page.frameLocator('//iframe[@id="left_page1"]');
  }

  private get centerIframe(): FrameLocator {
    return this.page.frameLocator('//iframe[@id="center_page"]');
  }

  // ═══════════════════════════════════════════════════════════
  // LOCATORS - NAVEGACIÓN (IFRAME LEFT)
  // ═══════════════════════════════════════════════════════════
  readonly inventoryMenu: Locator;
  readonly flowersSubmenu: Locator;
  readonly poReceivingLink: Locator;

  // ═══════════════════════════════════════════════════════════
  // LOCATORS - BÚSQUEDA (IFRAME CENTER)
  // ═══════════════════════════════════════════════════════════
  readonly searchInput: Locator;
  readonly searchButton: Locator;

  // ═══════════════════════════════════════════════════════════
  // LOCATORS - RECEPCIÓN (IFRAME CENTER)
  // ═══════════════════════════════════════════════════════════
  readonly receiveButton: Locator;
  readonly autofillIcon: Locator;
  readonly printButton: Locator;
  readonly saveButton: Locator;

  // ═══════════════════════════════════════════════════════════
  // LOCATORS - VALIDACIONES (IFRAME CENTER)
  // ═══════════════════════════════════════════════════════════
  readonly watermarkImage: Locator;

  constructor(page: Page) {
    super(page);

    // Navegación (en iframe left_page1)
    this.inventoryMenu = this.leftIframe.locator('//div[contains(text(), "Inventory")]').nth(0);
    this.flowersSubmenu = this.leftIframe.locator('//div[@title="Flowers"]').first();
    this.poReceivingLink = this.leftIframe.locator('//span[contains(text(), "PO Receiving")]').first();

    // Búsqueda (en iframe center_page)
    this.searchInput = this.centerIframe.locator('#txtSearchText');
    this.searchButton = this.centerIframe.locator('#btnSearch');

    // Recepción (en iframe center_page)
    this.receiveButton = this.centerIframe.locator('//input[@value="Receive"]');
    this.autofillIcon = this.centerIframe.locator('//img[@title="Click for auto-filling..."]');
    this.printButton = this.centerIframe.locator('#btnPrint');
    this.saveButton = this.centerIframe.locator('#btnSave');

    // Validaciones (en iframe center_page)
    this.watermarkImage = this.centerIframe.locator('#imgPOReceived');
  }

  // ═══════════════════════════════════════════════════════════
  // MÉTODOS PÚBLICOS - NAVEGACIÓN
  // ═══════════════════════════════════════════════════════════

  /**
   * Navega al módulo PO Receiving
   * Ruta: Inventory → Flowers → PO Receiving
   */
  async navigateToReceiving() {
    console.log('🧭 Navegando a Inventory → Flowers → PO Receiving...');

    // Clic en Inventory (menú principal)
    await this.clickWithRetry(this.inventoryMenu);
    await this.wait(800);
    await this.screenshot('01-inventory-menu-clicked');

    // Clic en Flowers (submenu)
    await this.clickWithRetry(this.flowersSubmenu);
    await this.wait(800);
    await this.screenshot('02-flowers-submenu-clicked');

    // Clic en PO Receiving (opción final)
    await this.clickWithRetry(this.poReceivingLink);
    await this.waitForSpinners();
    await this.screenshot('03-po-receiving-page-loaded');

    console.log('✅ Navegación completada');
  }

  // ═══════════════════════════════════════════════════════════
  // MÉTODOS PÚBLICOS - BÚSQUEDA
  // ═══════════════════════════════════════════════════════════

  /**
   * Busca una PO por su número
   * @param poNumber - Número de la PO a buscar (ej. "314488")
   */
  async searchPO(poNumber: string) {
    console.log(`🔍 Buscando PO #${poNumber}...`);

    // Ingresar número de PO
    await this.searchInput.fill(poNumber);
    await this.screenshot(`04-po-search-input-${poNumber}`);

    // Clic en Search
    await this.clickWithRetry(this.searchButton);
    await this.waitForSpinners();
    await this.wait(2000); // Esperar carga de tabla
    await this.screenshot(`05-po-search-results-${poNumber}`);

    console.log(`✅ PO #${poNumber} encontrada`);
  }

  // ═══════════════════════════════════════════════════════════
  // MÉTODOS PÚBLICOS - RECEPCIÓN
  // ═══════════════════════════════════════════════════════════

  /**
   * Ejecuta el proceso completo de recepción de la PO
   * Flujo: Receive → Autofill → Print → Save → Validar Alert
   */
  async receivePO() {
    console.log('📦 Iniciando proceso de recepción...');

    // 1. Clic en Receive
    await this.clickWithRetry(this.receiveButton);
    await this.waitForSpinners();
    await this.screenshot('06-receive-button-clicked');

    // 2. Clic en Autofill (icono)
    await this.clickWithRetry(this.autofillIcon);
    await this.waitForSpinners();
    await this.screenshot('07-autofill-icon-clicked');

    // 3. Clic en Print (Receive boxes)
    await this.clickWithRetry(this.printButton);
    await this.waitForSpinners();
    await this.screenshot('08-print-button-clicked');

    // 4. Configurar listener para alerta ANTES del clic
    console.log('📋 Configurando listener para alerta del browser...');
    const dialogPromise = new Promise<void>((resolve) => {
      this.page.once('dialog', async dialog => {
        console.log(`⚠️ Alerta detectada: "${dialog.message()}"`);
        await dialog.accept();
        console.log('✅ Alerta aceptada');
        resolve();
      });
      // Auto-resolver después de 3 segundos si no hay alerta
      setTimeout(() => resolve(), 3000);
    });
    
    // 5. Clic en Save (Accept P.O)
    await this.clickWithRetry(this.saveButton);
    await this.waitForSpinners();
    
    // 6. Esperar a que se maneje la alerta
    await dialogPromise;
    await this.wait(1000);

    await this.screenshot('09-save-button-clicked');
    console.log('✅ Proceso de recepción completado');
  }

  // ═══════════════════════════════════════════════════════════
  // MÉTODOS PÚBLICOS - VALIDACIONES
  // ═══════════════════════════════════════════════════════════

  /**
   * Valida que aparezca el mensaje de éxito
   * "Purchase Order Received Successfully!"
   */
  async validateSuccessMessage() {
    console.log('✔️ Validando mensaje de éxito...');

    // Buscar alerta con texto esperado en el iframe center
    const successAlert = this.centerIframe.locator('//*[contains(text(), "Purchase Order Received Successfully!")]');
    
    // Esperar que sea visible
    await expect(successAlert).toBeVisible({ timeout: 10000 });
    await this.screenshot('10-success-message-visible');

    console.log('✅ Mensaje de éxito validado');
  }

  /**
   * Valida que la marca de agua de PO recibida esté visible
   * Selector: id=imgPOReceived
   */
  async validateWatermark() {
    console.log('🖼️ Validando marca de agua (imgPOReceived)...');

    // Validar que la imagen de marca de agua sea visible
    await expect(this.watermarkImage).toBeVisible({ timeout: 10000 });
    await this.screenshot('11-watermark-visible');

    console.log('✅ Marca de agua validada');
  }

  // ═══════════════════════════════════════════════════════════
  // MÉTODOS PRIVADOS - HELPERS
  // ═══════════════════════════════════════════════════════════

  /**
   * Espera a que desaparezcan spinners comunes
   * Soporta: .working, .loading, .spinner
   */
  private async waitForSpinners() {
    const spinnerSelectors = ['.working', '.loading', '.spinner'];
    
    for (const selector of spinnerSelectors) {
      try {
        const spinner = this.centerIframe.locator(selector);
        const count = await spinner.count();
        if (count > 0) {
          await spinner.waitFor({ state: 'hidden', timeout: 10000 });
        }
      } catch (error) {
        // Ignorar si no existe
      }
    }
  }

  /**
   * Hace clic con reintentos (heredado de BasePage pero adaptado para Locators)
   * @param locator - Locator del elemento
   * @param maxRetries - Número de reintentos (default: 2)
   */
  private async clickWithRetry(locator: Locator, maxRetries: number = 2) {
    for (let attempt = 0; attempt <= maxRetries; attempt++) {
      try {
        await locator.click({ timeout: 10000 });
        return; // Éxito
      } catch (error: any) {
        if (attempt === maxRetries) {
          throw new Error(`❌ No se pudo hacer clic después de ${maxRetries + 1} intentos: ${error.message}`);
        }
        console.warn(`⚠️ Intento ${attempt + 1} de clic falló, reintentando...`);
        await this.wait(1000);
      }
    }
  }
}
