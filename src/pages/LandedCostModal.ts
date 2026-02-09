import { Page, FrameLocator, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * Page Object para el modal/ventana Landed Cost de Webflowers
 * Permite gestionar costos de desembarque por producto
 * 
 * SELECTORES BASADOS EN CÓDIGO JAVA SERENITY (REALES)
 */
export class LandedCostModal extends BasePage {
  private centerFrame: FrameLocator;

  // Locators del modal Landed Cost - SELECTORES REALES DE WEBFLOWERS
  readonly productCheckbox1: Locator;       
  readonly productCheckbox2: Locator;       
  readonly productCheckbox3: Locator;       
  readonly applyButton: Locator;            
  readonly codeSearchInput: Locator;        
  readonly searchButton: Locator;           
  readonly resultLine1: Locator;            
  readonly resultLine2: Locator;            
  readonly resultLine3: Locator;            
  readonly applyPopupButton: Locator;       
  readonly closeButton: Locator;            
  
  // Locators para totales (labels de solo lectura) - REALES
  readonly totalAmountLabel: Locator;       
  readonly totalLandedLabel: Locator;       
  readonly totalAmountLandedLabel: Locator; 
  readonly totalAmount2Label: Locator;      

  constructor(page: Page) {
    super(page);
    
    this.centerFrame = this.page.frameLocator('iframe').nth(2);
    
    // Checkboxes para seleccionar productos (grilla principal)
    this.productCheckbox1 = this.centerFrame.locator("(//div[@ref='eContainer']//input[@ref='eInput'])[1]");
    this.productCheckbox2 = this.centerFrame.locator("(//div[@ref='eContainer']//input[@ref='eInput'])[2]");
    this.productCheckbox3 = this.centerFrame.locator("(//div[@ref='eContainer']//input[@ref='eInput'])[3]");
    
    // Botón para abrir popup de Landed Cost
    this.applyButton = this.centerFrame.locator('#btnAddlandedCostAll');
    
    // Campo de búsqueda de código en el popup
    this.codeSearchInput = this.centerFrame.locator("//input[@ng-model='filters.CodeOrDescription']");
    this.searchButton = this.centerFrame.locator('#btnQuickSearch');
    
    // Líneas de resultados en el popup (seleccionables)
    this.resultLine1 = this.centerFrame.locator("(//div[@id='materialModallandeCostByLine']//div[@ref='eContainer']//div[@aria-label='Press SPACE to select this row.'])[1]");
    this.resultLine2 = this.centerFrame.locator("(//div[@id='materialModallandeCostByLine']//div[@ref='eContainer']//div[@aria-label='Press SPACE to select this row.'])[2]");
    this.resultLine3 = this.centerFrame.locator("(//div[@id='materialModallandeCostByLine']//div[@ref='eContainer']//div[@aria-label='Press SPACE to select this row.'])[3]");
    
    // Botón para aplicar el Landed Cost seleccionado en el popup
    this.applyPopupButton = this.centerFrame.locator('#btnSavelandeCostByLine');
    
    // Botón para cerrar el popup
    this.closeButton = this.centerFrame.locator("//i[@class='ght-icons ght-icons-close float-r material-modal-close closmodal']");
    
    // LABELS DE TOTALES (pantalla principal PO)
    this.totalAmountLabel = this.centerFrame.locator("(//label[@class='wf-label ml-1 font-weight-bold ng-binding'])[1]");
    this.totalLandedLabel = this.centerFrame.locator("(//label[@class='wf-label ml-1 font-weight-bold ng-binding'])[2]");
    this.totalAmountLandedLabel = this.centerFrame.locator("(//label[@class='wf-label ml-1 font-weight-bold ng-binding'])[3]");
    this.totalAmount2Label = this.centerFrame.locator('#lblPurchaseOrderAmount');
  }

  /**
   * Selecciona checkboxes de productos en la grilla principal ANTES de abrir Landed Cost
   * @param productIndexes - Array de índices de productos a seleccionar (1-based: [1, 2, 3])
   */
  async selectProductCheckboxes(productIndexes: number[]) {
    console.log(`☑️  Seleccionando ${productIndexes.length} producto(s) para Landed Cost...`);
    
    for (const index of productIndexes) {
      let checkbox: Locator;
      
      switch (index) {
        case 1:
          checkbox = this.productCheckbox1;
          break;
        case 2:
          checkbox = this.productCheckbox2;
          break;
        case 3:
          checkbox = this.productCheckbox3;
          break;
        default:
          console.log(`⚠️  Índice ${index} no soportado (solo 1, 2, 3)`);
          continue;
      }
      
      await checkbox.waitFor({ state: 'visible', timeout: 10000 });
      await checkbox.check({ force: true });
      console.log(`  ✅ Producto ${index} seleccionado`);
      await this.wait(500);
    }
  }

  /**
   * Abre la ventana/modal de Landed Cost haciendo clic en btnAddlandedCostAll
   */
  async openLandedCostPopup() {
    console.log('💰 Abriendo popup de Landed Cost...');
    
    await this.applyButton.waitFor({ state: 'visible', timeout: 10000 });
    await this.applyButton.click();
    await this.wait(2000);
    await this.waitForLoadingComplete(this.centerFrame);
    console.log('✅ Popup de Landed Cost abierto');
  }

  /**
   * Busca un código de Landed Cost en el popup
   * @param code - Código a buscar (ej: "AIR", "OCEAN", "LC-001")
   */
  async searchLandedCostCode(code: string) {
    console.log(`  🔎 Buscando código "${code}" en popup Landed Cost...`);
    
    await this.codeSearchInput.waitFor({ state: 'visible', timeout: 10000 });
    await this.codeSearchInput.clear();
    await this.codeSearchInput.fill(code);
    await this.wait(1000);
    
    await this.searchButton.click();
    console.log('  ⏳ Esperando resultados de búsqueda...');
    await this.wait(2000);
    await this.waitForLoadingComplete(this.centerFrame);
    
    console.log(`  ✅ Búsqueda completada: "${code}"`);
  }

  /**
   * Selecciona una línea de resultados en el popup de Landed Cost
   * @param lineNumber - Número de línea (1, 2, o 3)
   */
  async selectResultLine(lineNumber: number) {
    console.log(`  📝 Seleccionando línea ${lineNumber} de resultados...`);
    
    let resultLine: Locator;
    
    switch (lineNumber) {
      case 1:
        resultLine = this.resultLine1;
        break;
      case 2:
        resultLine = this.resultLine2;
        break;
      case 3:
        resultLine = this.resultLine3;
        break;
      default:
        throw new Error(`Línea ${lineNumber} no soportada (solo 1, 2, 3)`);
    }
    
    await resultLine.waitFor({ state: 'visible', timeout: 10000 });
    await resultLine.click({ force: true });
    await this.wait(500);
    
    console.log(`  ✅ Línea ${lineNumber} seleccionada`);
  }

  /**
   * Aplica el Landed Cost seleccionado en el popup (btnSavelandeCostByLine)
   */
  async applyLandedCostInPopup() {
    console.log('  💾 Aplicando Landed Cost seleccionado en popup...');
    
    await this.applyPopupButton.waitFor({ state: 'visible', timeout: 10000 });
    await this.applyPopupButton.click();
    await this.wait(2000);
    await this.waitForLoadingComplete(this.centerFrame);
    
    console.log('  ✅ Landed Cost aplicado');
  }

  /**
   * Captura todos los totales de la pantalla principal PO
   * @returns Objeto con los 4 totales capturados
   */
  async captureTotals(): Promise<{
    totalAmount: number;
    totalLanded: number;
    totalAmountLanded: number;
    totalAmount2: number;
  }> {
    console.log('📊 Capturando totales de la pantalla PO...');
    
    await this.wait(1500);
    
    const totalAmountText = await this.totalAmountLabel.innerText().catch(() => '0');
    const totalLandedText = await this.totalLandedLabel.innerText().catch(() => '0');
    const totalAmountLandedText = await this.totalAmountLandedLabel.innerText().catch(() => '0');
    const totalAmount2Text = await this.totalAmount2Label.innerText().catch(() => '0');
    
    const parseAmount = (text: string): number => {
      const cleaned = text.replace(/[$,]/g, '').trim();
      return parseFloat(cleaned) || 0;
    };
    
    const totals = {
      totalAmount: parseAmount(totalAmountText),
      totalLanded: parseAmount(totalLandedText),
      totalAmountLanded: parseAmount(totalAmountLandedText),
      totalAmount2: parseAmount(totalAmount2Text)
    };
    
    console.log('\n╔═══════════════════════════════════════════════╗');
    console.log('║          TOTALES CAPTURADOS                   ║');
    console.log('╠═══════════════════════════════════════════════╣');
    console.log(`║ Total Amount:        ${totals.totalAmount.toFixed(2).padStart(15)} ║`);
    console.log(`║ Total Landed:        ${totals.totalLanded.toFixed(2).padStart(15)} ║`);
    console.log(`║ Total Amount+Landed: ${totals.totalAmountLanded.toFixed(2).padStart(15)} ║`);
    console.log(`║ Total Amount (alt):  ${totals.totalAmount2.toFixed(2).padStart(15)} ║`);
    console.log('╚═══════════════════════════════════════════════╝\n');
    
    return totals;
  }

  /**
   * Valida que Total Amount + Total Landed = Total Amount+Landed
   */
  validateTotalAmountPlusLanded(totals: { totalAmount: number; totalLanded: number; totalAmountLanded: number }): boolean {
    console.log('✔️  Validando: Total Amount + Total Landed = Total Amount+Landed...');
    
    const tolerance = 0.1;
    const calculated = totals.totalAmount + totals.totalLanded;
    const difference = Math.abs(calculated - totals.totalAmountLanded);
    const isValid = difference <= tolerance;
    
    if (isValid) {
      console.log(`  ✅ VALIDACIÓN EXITOSA: ${totals.totalAmount.toFixed(2)} + ${totals.totalLanded.toFixed(2)} = ${calculated.toFixed(2)} ≈ ${totals.totalAmountLanded.toFixed(2)}`);
      console.log(`  📐 Diferencia: ${difference.toFixed(2)} (tolerancia: ${tolerance})`);
    } else {
      console.log(`  ❌ VALIDACIÓN FALLIDA: ${totals.totalAmount.toFixed(2)} + ${totals.totalLanded.toFixed(2)} = ${calculated.toFixed(2)} ≠ ${totals.totalAmountLanded.toFixed(2)}`);
      console.log(`  📐 Diferencia: ${difference.toFixed(2)} (excede tolerancia de ${tolerance})`);
    }
    
    return isValid;
  }

  /**
   * Valida que Total Amount coincida con Total Amount2
   */
  validateTotalAmountConsistency(totals: { totalAmount: number; totalAmount2: number }): boolean {
    console.log('✔️  Validando: Total Amount vs Total Amount (alternativo)...');
    
    const tolerance = 0.1;
    const difference = Math.abs(totals.totalAmount - totals.totalAmount2);
    const isValid = difference <= tolerance;
    
    if (isValid) {
      console.log(`  ✅ VALIDACIÓN EXITOSA: Total Amount (${totals.totalAmount.toFixed(2)}) ≈ Total Amount2 (${totals.totalAmount2.toFixed(2)})`);
      console.log(`  📐 Diferencia: ${difference.toFixed(2)} (tolerancia: ${tolerance})`);
    } else {
      console.log(`  ❌ VALIDACIÓN FALLIDA: Total Amount (${totals.totalAmount.toFixed(2)}) ≠ Total Amount2 (${totals.totalAmount2.toFixed(2)})`);
      console.log(`  📐 Diferencia: ${difference.toFixed(2)} (excede tolerancia de ${tolerance})`);
    }
    
    return isValid;
  }

  /**
   * Cierra el popup de Landed Cost
   */
  async closeLandedCostPopup() {
    console.log('🚪 Cerrando popup de Landed Cost...');
    
    try {
      await this.closeButton.waitFor({ state: 'visible', timeout: 10000 });
      await this.closeButton.click();
      await this.wait(1000);
      console.log('✅ Popup cerrado');
    } catch (error) {
      console.log('⚠️  No se pudo cerrar popup');
      await this.page.keyboard.press('Escape');
      await this.wait(500);
    }
  }

  /**
   * Flujo completo de Landed Cost basado en IDs REALES de Webflowers
   */
  async processLandedCostFlow(
    productIndexes: number[], 
    codes: string[]
  ): Promise<{
    totals: { totalAmount: number; totalLanded: number; totalAmountLanded: number; totalAmount2: number };
    validation: { sumValid: boolean; consistencyValid: boolean };
  }> {
    console.log('\n╔═══════════════════════════════════════════════╗');
    console.log('║      INICIANDO FLUJO LANDED COST              ║');
    console.log('╚═══════════════════════════════════════════════╝\n');
    
    await this.selectProductCheckboxes(productIndexes);
    await this.openLandedCostPopup();
    
    for (let i = 0; i < productIndexes.length; i++) {
      const productIndex = productIndexes[i];
      const code = codes[i] || `LC-${i + 1}`;
      
      console.log(`\n--- PROCESANDO PRODUCTO ${productIndex} (${i + 1}/${productIndexes.length}) ---`);
      
      await this.searchLandedCostCode(code);
      await this.selectResultLine(1);
      await this.applyLandedCostInPopup();
      
      if (i < productIndexes.length - 1) {
        await this.wait(1500);
      }
    }
    
    await this.closeLandedCostPopup();
    await this.wait(2000);
    
    const totals = await this.captureTotals();
    const sumValid = this.validateTotalAmountPlusLanded(totals);
    const consistencyValid = this.validateTotalAmountConsistency(totals);
    
    console.log('\n╔═══════════════════════════════════════════════╗');
    console.log('║      FLUJO LANDED COST COMPLETADO             ║');
    console.log('╚═══════════════════════════════════════════════╝\n');
    
    return {
      totals,
      validation: { sumValid, consistencyValid }
    };
  }
}
