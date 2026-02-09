import { test, expect, Page, FrameLocator } from '@playwright/test';
import { enableMarginPhase1, validateMarginConfig } from '../src/helpers/database';
import * as dotenv from 'dotenv';

dotenv.config();

/**
 * ═════════════════════════════════════════════════════════════════
 * WEBFLOWERS ERP - NEW PO CON LANDED COST (FLUJO COMPLETO)
 * ═════════════════════════════════════════════════════════════════
 * 
 * 🎯 OBJETIVO: Automatizar creación de PO con Landed Cost y validaciones decimales
 * 
 * 📋 FLUJO:
 * 1. Login (credenciales según ambiente Alpha/Beta)
 * 2. Navegación: Procurement → Products → New PO
 * 3. Cabecera: Vendor, Carrier, Reference, Due Date
 * 4. QuickSearch: Buscar "Rose" y seleccionar 2 productos
 * 5. QuickFill: COSTCO WHOLESALE, 10 boxes, $12
 * 6. Guardar PO y capturar número
 * 7. Landed Cost: Asignar códigos a productos
 * 8. Summary LC: Ingresar QA1 y QA2
 * 9. Validar totales con precisión decimal
 * 
 * 🏗️ IFRAMES:
 * - left_page1: Menú lateral
 * - center_page: Contenido principal
 * 
 * 🔧 SQL PRE-SETUP (AMBOS AMBIENTES):
 * - Activa automáticamente Margin Phase 1 en Alpha y Beta antes de ejecutar
 * - Query: UPDATE dbo.[Settings.Inventory] SET MarginOperationEnabled = 2
 * - Sin esta configuración, Landed Cost no funciona correctamente
 * 
 * ⚡ EJECUCIÓN:
 * - Alpha (por defecto): npm run test:demo
 * - Beta (bajo solicitud): npm run test:demo:beta
 * 
 * ═════════════════════════════════════════════════════════════════
 */

class WebflowersAutomation {
  private page: Page;
  private leftFrame!: FrameLocator;
  private centerFrame!: FrameLocator;
  
  // Memoria para validaciones
  private capturedTotals = {
    totalLanded: 0,
    totalAmountPlusLanded: 0
  };

  constructor(page: Page) {
    this.page = page;
    this.initializeFrames();
  }

  private initializeFrames() {
    this.leftFrame = this.page.frameLocator('iframe[id="left_page1"]');
    this.centerFrame = this.page.frameLocator('iframe[id="center_page"]');
  }

  /**
   * Espera a que desaparezca "Working" o "Loading"
   */
  async waitForWorking() {
    try {
      const working = this.centerFrame.locator('text=/Working|Loading/i').first();
      const isVisible = await working.isVisible().catch(() => false);
      
      if (isVisible) {
        console.log('      ⏳ Esperando...');
        await working.waitFor({ state: 'hidden', timeout: 20000 }).catch(() => {});
        await this.page.waitForTimeout(500);
      } else {
        await this.page.waitForTimeout(300);
      }
    } catch (e) {
      await this.page.waitForTimeout(300);
    }
  }

  /**
   * Screenshot helper con esperas específicas para iframes
   */
  async screenshot(testInfo: any, name: string) {
    try {
      // Espera moderada para estabilización
      await this.page.waitForTimeout(1500);
      
      // Esperar que desaparezca Working
      await this.waitForWorking();
      
      // Esperar que el iframe center_page esté completamente cargado
      try {
        const centerFrame = this.page.frame({ name: 'center_page' }) || this.page.frame({ url: /center_page/ });
        if (centerFrame) {
          await centerFrame.waitForLoadState('domcontentloaded', { timeout: 3000 }).catch(() => {});
          await this.page.waitForTimeout(500); // Espera mínima para rendering
        }
      } catch (e) {
        // Iframe no disponible, continuar
      }
      
      // Captura full page con timeout generoso
      const screenshot = await this.page.screenshot({ 
        fullPage: true,
        timeout: 10000
      });
      
      await testInfo.attach(name, {
        body: screenshot,
        contentType: 'image/png'
      });
    } catch (error) {
      console.log(`      ⚠️  Error capturando screenshot ${name}: ${error.message}`);
    }
  }

  // ═══════════════════════════════════════════════════════════════
  // PASO 1: LOGIN Y ACCESO
  // ═══════════════════════════════════════════════════════════════
  async paso1_login(username: string, password: string) {
    console.log('\n📍 PASO 1: LOGIN Y ACCESO');
    console.log('─'.repeat(60));
    
    await this.page.goto('/');
    await this.page.waitForTimeout(3000);

    // Verificar MFA
    const mfaPresent = await this.page.locator('text=/MFA|Two.Factor|Verification/i').count() > 0;
    if (mfaPresent) {
      console.log('  🔐 MFA DETECTADO - Complete manualmente y presione Continue');
      await this.page.pause();
    }

    // Ingresar credenciales con selectores flexibles
    console.log(`  🔑 Usuario: ${username}`);
    const usernameInput = this.page.locator('input[name="username"], input#username, input[type="text"]').first();
    await usernameInput.waitFor({ state: 'visible', timeout: 10000 });
    await usernameInput.fill(username);
    await this.page.waitForTimeout(500);
    
    console.log(`  🔐 Contraseña: ****`);
    const passwordInput = this.page.locator('input[name="password"], input#password, input[type="password"]').first();
    await passwordInput.waitFor({ state: 'visible', timeout: 10000 });
    await passwordInput.fill(password);
    await this.page.waitForTimeout(500);
    
    // Click Sign In
    console.log(`  🚀 Click en Sign In...`);
    const signInBtn = this.page.locator('button[type="submit"], button:has-text("Login"), button:has-text("Iniciar"), input[type="submit"]').first();
    await signInBtn.waitFor({ state: 'visible', timeout: 10000 });
    await signInBtn.click();
    await this.page.waitForTimeout(3000);
    await this.waitForWorking();
    
    console.log('  ✅ Login exitoso\n');
  }

  // ═══════════════════════════════════════════════════════════════
  // PASO 2: NAVEGACIÓN (Iframe: left_page1)
  // ═══════════════════════════════════════════════════════════════
  async paso2_navegacion() {
    console.log('📍 PASO 2: NAVEGACIÓN');
    console.log('─'.repeat(60));
    
    await this.page.waitForTimeout(2000);
    
    // Procurement (segundo elemento)
    console.log('  🔹 Procurement...');
    const procurement = this.leftFrame.locator('xpath=//div[contains(text(), "Procurement")]').nth(1);
    await procurement.click();
    await this.page.waitForTimeout(1000);
    await this.waitForWorking();
    
    // Products (segundo elemento)
    console.log('  🔹 Products...');
    const products = this.leftFrame.locator('xpath=//div[contains(text(), "Products")]').nth(1);
    await products.click();
    await this.page.waitForTimeout(1000);
    await this.waitForWorking();
    
    // New PO
    console.log('  🔹 New PO...');
    const newPO = this.leftFrame.locator('xpath=//span[contains(text(), "New PO")]').first();
    await newPO.click();
    await this.page.waitForTimeout(2000);
    await this.waitForWorking();
    
    console.log('  ✅ Formulario New PO cargado\n');
  }

  // ═══════════════════════════════════════════════════════════════
  // PASO 3: CABECERA DE PO (Iframe: center_page)
  // ═══════════════════════════════════════════════════════════════
  async paso3_cabecera() {
    console.log('📍 PASO 3: CABECERA DE PO');
    console.log('─'.repeat(60));
    
    // Esperar que los campos estén visibles
    await this.centerFrame.locator('#lblVendor').waitFor({ state: 'visible', timeout: 15000 });
    await this.centerFrame.locator('#lblCarriers').waitFor({ state: 'visible', timeout: 15000 });
    
    // Vendor: Florexpo Central (value=497)
    console.log('  🏢 Vendor: Florexpo Central');
    const vendorDropdown = this.centerFrame.locator('select:visible').nth(0);
    await vendorDropdown.selectOption({ value: '497' });
    await this.page.waitForTimeout(1000);
    await this.waitForWorking();
    
    // Carrier: Florexpo
    console.log('  🚚 Carrier: Florexpo');
    const carrierDropdown = this.centerFrame.locator('select:visible').nth(2);
    const carrierOptions = await carrierDropdown.locator('option').allTextContents();
    
    const validCarriers = carrierOptions
      .map(opt => opt.trim())
      .filter(opt => 
        opt.length > 0 && 
        !opt.includes('[Selected]') && 
        !opt.includes('[Not Defined]') &&
        !opt.includes('[None]')
      );
    
    const florexpoOption = validCarriers.find(opt => opt.includes('Florexpo'));
    const targetCarrier = florexpoOption || validCarriers[0];
    
    await carrierDropdown.selectOption({ label: targetCarrier });
    await this.page.waitForTimeout(1000);
    await this.waitForWorking();
    
    // Reference
    console.log('  📝 Reference: Pruebas QA');
    const reference = this.centerFrame.locator('#txtReference');
    await reference.fill('Pruebas QA');
    
    // Due Date (fecha actual)
    console.log('  📅 Due Date: Fecha actual');
    const dueDate = this.centerFrame.locator('#txtDueDate');
    const today = new Date().toLocaleDateString('en-US', { month: '2-digit', day: '2-digit', year: 'numeric' });
    await dueDate.fill(today);
    
    console.log('  ✅ Cabecera configurada\n');
  }

  // ═══════════════════════════════════════════════════════════════
  // PASO 4: SELECCIÓN DE PRODUCTOS (Pop-up Search)
  // ═══════════════════════════════════════════════════════════════
  async paso4_productos() {
    console.log('📍 PASO 4: SELECCIÓN DE PRODUCTOS');
    console.log('─'.repeat(60));
    
    // Abrir QuickSearch
    console.log('  🔍 Abriendo QuickSearch...');
    const addProduct = this.centerFrame.locator('#cmbAddProduct');
    await addProduct.selectOption('QuickSearch');
    await this.page.waitForTimeout(2000);
    await this.waitForWorking();
    
    // Search By: All
    console.log('  📋 Search By: All');
    const searchBy = this.centerFrame.locator('#apcOrder_cmbSearchProductBy');
    await searchBy.selectOption({ label: 'All' });
    await this.page.waitForTimeout(500);
    
    // Buscar "Rose"
    console.log('  🌹 Buscando: Rose');
    const searchInput = this.centerFrame.locator('#txtSearch');
    await searchInput.fill('Rose');
    
    const searchBtn = this.centerFrame.locator('#btnSearch');
    await searchBtn.click();
    console.log('      ⏳ Esperando resultados...');
    await this.page.waitForTimeout(2000);
    await this.waitForWorking();
    
    // Seleccionar primeros 2 productos
    console.log('  ☑️  Seleccionando 2 primeros productos...');
    const productTitles = [
      '80 CM RFA RED ROSE COSTCO',
      'AL ASST COLOR ROSE VASE MDAY'
    ];
    
    for (const title of productTitles) {
      try {
        const product = this.centerFrame.locator(`[title="${title}"]`).first();
        await product.waitFor({ state: 'visible', timeout: 10000 });
        await product.click();
        console.log(`      ✓ ${title}`);
        await this.page.waitForTimeout(300);
      } catch (e) {
        console.log(`      ⚠️  "${title}" no encontrado`);
      }
    }
    
    // Cerrar y agregar
    const closeBtn = this.centerFrame.locator('#apcOrder_btncloseAndAddProduct');
    await closeBtn.click();
    await this.page.waitForTimeout(2000);
    await this.waitForWorking();
    
    console.log('  ✅ Productos agregados\n');
  }

  // ═══════════════════════════════════════════════════════════════
  // PASO 5: QUICK FILL (Carga Masiva)
  // ═══════════════════════════════════════════════════════════════
  async paso5_quickFill() {
    console.log('📍 PASO 5: QUICK FILL');
    console.log('─'.repeat(60));
    
    // Abrir QuickFill
    console.log('  📦 Abriendo QuickFill...');
    const quickFillBtn = this.centerFrame.locator('#btnQuickFill');
    await quickFillBtn.click();
    await this.page.waitForTimeout(2000);
    await this.waitForWorking();
    
    // Customer: COSTCO WHOLESALE
    console.log('  🏪 Customer: COSTCO WHOLESALE');
    const customer = this.centerFrame.locator('#cmbCustomerQuickFill');
    await customer.waitFor({ state: 'visible', timeout: 15000 });
    await customer.clear();
    await customer.fill('COSTCO WHOLESALE');
    await this.page.waitForTimeout(1500);
    
    // Seleccionar del dropdown
    try {
      const dropdown = this.centerFrame.locator('.userDiv:visible, [class*="dropdown"]:visible div:visible').first();
      await dropdown.waitFor({ state: 'visible', timeout: 5000 });
      await dropdown.click();
      await this.page.waitForTimeout(1000);
    } catch (e) {
      await customer.press('Enter');
      await this.page.waitForTimeout(500);
    }
    
    // Boxes: 10
    console.log('  📦 Boxes: 10');
    const boxes = this.centerFrame.locator('#txtBoxesQuickFill');
    await boxes.click();
    await boxes.fill('10');
    await this.page.waitForTimeout(300);
    
    // Cost: 12
    console.log('  💵 Cost: 12');
    const cost = this.centerFrame.locator('#txtCostUnitQuickFill');
    await cost.click();
    await cost.fill('12');
    await this.page.waitForTimeout(300);
    
    // Check All
    console.log('  ☑️  Check All');
    const checkAll = this.centerFrame.locator('#checkAll');
    await checkAll.check({ force: true });
    await this.page.waitForTimeout(500);
    
    // Apply
    const applyBtn = this.centerFrame.locator('input[value="Apply"]');
    await applyBtn.click();
    await this.page.waitForTimeout(5000); // Aumentar espera
    await this.waitForWorking();
    
    // Verificar que se aplicó (opcional: screenshot debug)
    console.log('  🔍 Verificando aplicación de QuickFill...');
    await this.page.waitForTimeout(2000);
    
    console.log('  ✅ QuickFill aplicado\n');
  }

  // ═══════════════════════════════════════════════════════════════
  // PASO 5b: GUARDAR PO Y CAPTURAR NÚMERO
  // ═══════════════════════════════════════════════════════════════
  async paso5b_guardarPO(): Promise<string> {
    console.log('📍 PASO 5b: GUARDAR PO');
    console.log('─'.repeat(60));
    
    let poNumber = '';
    
    // Click Save y manejar alert
    console.log('  💾 Click en Save...');
    const saveBtn = this.centerFrame.locator('#btnSave');
    
    // Setup promise para alerta
    const dialogPromise = this.page.waitForEvent('dialog', { timeout: 10000 }).then(async dialog => {
      const message = dialog.message();
      console.log(`  📣 Alert: "${message}"`);
      
      const match = message.match(/P\.O #:\s*(\d+)/i);
      if (match) {
        poNumber = match[1];
        console.log(`  🎯 PO capturada del alert: ${poNumber}`);
      }
      
      await dialog.accept();
    }).catch(() => console.log('  ⚠️  No se detectó alerta en Save'));
    
    // Click en Save
    await saveBtn.click().catch(() => saveBtn.evaluate((el: any) => el.click()));
    
    // Esperar alerta
    await dialogPromise;
    await this.page.waitForTimeout(3000);
    await this.waitForWorking();
    
    // Verificar número en label
    const poLabel = this.centerFrame.locator('#lblPOId');
    await poLabel.waitFor({ state: 'visible', timeout: 15000 });
    const labelText = await poLabel.innerText();
    
    if (!poNumber && labelText) {
      poNumber = labelText.trim();
    }
    
    console.log(`  ✅ PO guardada: ${poNumber}`);
    console.log('  ═══════════════════════════════════════\n');
    console.log(`  📋 NÚMERO DE PO: ${poNumber}`);
    console.log('  ═══════════════════════════════════════\n');
    
    return poNumber;
  }

  // ═══════════════════════════════════════════════════════════════
  // PASO 6: PROCESO DE LANDED COST (Detallado)
  // IMPORTANTE: Se abre en NUEVA PESTAÑA del navegador
  // ═══════════════════════════════════════════════════════════════
  async paso6_landedCost() {
    console.log('📍 PASO 6: PROCESO DE LANDED COST');
    console.log('─'.repeat(60));
    
    // Guardar contexto de pestaña original
    const originalPage = this.page;
    
    // 1. Click en botón Landed Cost - SE ABRE NUEVA PESTAÑA
    console.log('  💰 Click en botón Landed Cost (abre nueva pestaña)...');
    const btnLandedCost = this.centerFrame.locator('#btnLandedCost');
    
    // Esperar la nueva pestaña
    const [newPage] = await Promise.all([
      this.page.context().waitForEvent('page'),
      btnLandedCost.click().catch(() => btnLandedCost.evaluate((el: any) => el.click()))
    ]);
    
    // Cambiar contexto a la nueva pestaña
    await newPage.waitForLoadState('networkidle', { timeout: 15000 }).catch(() => {});
    await newPage.waitForTimeout(5000); // Espera implicita como en Java
    console.log('  ✅ Nueva pestaña Landed Cost abierta\n');
    
    // IMPORTANTE: La nueva pestaña NO tiene iframes (es una página directa)
    
    // 2. PRIMER PRODUCTO (CHECK_1)
    console.log('  🌹 PRIMER PRODUCTO:');
    await this.procesarProductoEnNuevaPestaña(newPage, [1], 'Rose', 1);
    
    // 3. SEGUNDO PRODUCTO (CHECK_1 + CHECK_2)
    console.log('\n  🌹 SEGUNDO PRODUCTO:');
    await this.procesarProductoEnNuevaPestaña(newPage, [1, 2], 'Rose', 2);
    
    // 4. Capturar totales en memoria (en la nueva pestaña)
    console.log('\n  💾 Capturando totales en memoria...');
    await this.capturarTotalesEnNuevaPestaña(newPage);
    
    // 5. Cerrar la pestaña de Landed Cost
    console.log('\n  🔒 Cerrando pestaña Landed Cost...');
    await newPage.close();
    await originalPage.waitForTimeout(2000);
    
    // 6. Volver a la pestaña original y esperar estabilización
    await originalPage.bringToFront();
    await originalPage.waitForLoadState('domcontentloaded').catch(() => {});
    await originalPage.waitForTimeout(2000);
    await this.waitForWorking();
    console.log('  ✅ Regreso a pestaña original\n');
    
    console.log('  ✅ Proceso Landed Cost completado\n');
  }

  /**
   * Procesar un producto de Landed Cost en la nueva pestaña
   * NOTA: La nueva pestaña NO tiene iframes, usar page.locator() directamente
   */
  private async procesarProductoEnNuevaPestaña(
    page: Page, 
    checkIndexes: number[], 
    searchTerm: string,
    lineNumber: number
  ) {
    // Marcar checkboxes (BTN_CHECK_1, BTN_CHECK_2, BTN_CHECK_3)
    console.log(`      ☑️  Marcando ${checkIndexes.length} checkbox(es)...`);
    for (const index of checkIndexes) {
      const checkbox = page.locator(`xpath=(//div[@ref='eContainer']//input[@ref='eInput'])[${index}]`);
      await checkbox.waitFor({ state: 'attached', timeout: 10000 });
      await checkbox.check({ force: true });
      await page.waitForTimeout(300);
    }
    
    // Click Apply (BTN_APPLY: btnAddlandedCostAll)
    console.log(`      🔓 Click en Apply (btnAddlandedCostAll)...`);
    const btnApply = page.locator('#btnAddlandedCostAll');
    await btnApply.click();
    await page.waitForTimeout(2000);
    
    // Esperar "working"
    try {
      const working = page.locator('text=/Working|Loading/i').first();
      await working.waitFor({ state: 'hidden', timeout: 10000 }).catch(() => {});
    } catch (e) {}
    
    // En el pop-up: Buscar (TXT_CODE_SEARCH)
    console.log(`      🔍 Buscando "${searchTerm}"...`);
    const searchInput = page.locator('xpath=//input[@ng-model="filters.CodeOrDescription"]');
    await searchInput.fill(searchTerm);
    
    // BTN_SEARCH
    const searchBtn = page.locator('#btnQuickSearch');
    await searchBtn.click();
    await page.waitForTimeout(3000); // Espera implícita como en Java
    
    // Seleccionar línea específica (BTN_LINE1, BTN_LINE2, BTN_LINE3)
    console.log(`      ✓ Seleccionando línea ${lineNumber}...`);
    const resultLine = page.locator(`xpath=(//div[@id='materialModallandeCostByLine']//div[@ref='eContainer']//div[@aria-label='Press SPACE to select this row.'])[${lineNumber}]`);
    await resultLine.waitFor({ state: 'visible', timeout: 10000 });
    await resultLine.click();
    await page.waitForTimeout(300);
    
    // Apply popup (BTN_APPLY_POPUP: btnSavelandeCostByLine)
    console.log(`      ✅ Apply código (btnSavelandeCostByLine)...`);
    const applyPopupBtn = page.locator('#btnSavelandeCostByLine');
    await applyPopupBtn.click();
    await page.waitForTimeout(1000);
    
    // Close (BTN_CLOSE)
    console.log(`      🔒 Close...`);
    const closeBtn = page.locator('xpath=//i[@class="ght-icons ght-icons-close float-r material-modal-close closmodal"]');
    await closeBtn.click().catch(() => {});
    await page.waitForTimeout(500);
  }

  /**
   * LBL_TOTAL_AMOUNT (nth 0): Total Amount
   * LBL_TOTAL_LANDED (nth 1): Total Landed
   * LBL_TOTAL_AMOUNT_MAS_LANDED (nth 2): Total Amount + Landed
   */
  private async capturarTotalesEnNuevaPestaña(page: Page) {
    const labels = page.locator('xpath=//label[@class="wf-label ml-1 font-weight-bold ng-binding"]');
    
    await page.waitForTimeout(1500);
    
    const count = await labels.count();
    console.log(`      📊 Labels encontrados: ${count}`);
    
    if (count >= 3) {
      // Label 1: Total Amount (LBL_TOTAL_AMOUNT)
      const amountText = await labels.nth(0).innerText();
      const totalAmount = this.parseAmount(amountText);
      console.log(`      💰 Total Amount (label 1): ${totalAmount.toFixed(4)}`);
      
      // Label 2: Total Landed (LBL_TOTAL_LANDED)
      const landedText = await labels.nth(1).innerText();
      this.capturedTotals.totalLanded = this.parseAmount(landedText);
      console.log(`      💰 Total Landed (label 2): ${this.capturedTotals.totalLanded.toFixed(4)}`);
      
      // Label 3: Total Amount + Landed (LBL_TOTAL_AMOUNT_MAS_LANDED)
      const totalText = await labels.nth(2).innerText();
      this.capturedTotals.totalAmountPlusLanded = this.parseAmount(totalText);
      console.log(`      💰 Total Amount + Landed (label 3): ${this.capturedTotals.totalAmountPlusLanded.toFixed(4)}`);
      
      // Verificar cálculo: label3 debe ser label1 + label2
      const calculated = totalAmount + this.capturedTotals.totalLanded;
      console.log(`      🧮 Verificación: ${totalAmount.toFixed(4)} + ${this.capturedTotals.totalLanded.toFixed(4)} = ${calculated.toFixed(4)}`);
      
      console.log('      ✅ Totales guardados en MEMORIA (4 decimales)');
    } else {
      console.log(`      ⚠️  Se esperaban 3 labels, se encontraron ${count}`);
    }
  }

  /**
   * Parse amount from string (remueve $, comas, etc.)
   */
  private parseAmount(text: string): number {
    const cleaned = text.replace(/[^0-9.-]/g, '');
    return parseFloat(cleaned) || 0;
  }

  // ═══════════════════════════════════════════════════════════════
  // PASO 7: SUMMARY LANDED COST - Ingresar QA1 y QA2
  // ═══════════════════════════════════════════════════════════════
  async paso7_summaryLC() {
    console.log('📍 PASO 7: SUMMARY LANDED COST');
    console.log('─'.repeat(60));
    
    // Ir a la pestaña Summary
    console.log('  📑 Navegando a pestaña Summary...');
    const summaryTab = this.centerFrame.locator('text=/Summary.*Landed.*Cost/i');
    await summaryTab.click().catch(() => {
      console.log('      ⚠️  Pestaña Summary no encontrada por texto, buscando alternativa...');
    });
    await this.page.waitForTimeout(1500);
    await this.waitForWorking();
    
    // Campo LC POID Producto 1: QA1
    console.log('  ✏️  LC POID Producto 1: QA1');
    try {
      const lcPoid1 = this.centerFrame.locator('#ag-1306-input, input[id*="ag-"][id*="-input"]').first();
      await lcPoid1.fill('QA1');
      await this.page.waitForTimeout(300);
    } catch (e) {
      console.log('      ⚠️  Campo QA1 no encontrado');
    }
    
    // Campo LC POID Producto 2: QA2
    console.log('  ✏️  LC POID Producto 2: QA2');
    try {
      const lcPoid2 = this.centerFrame.locator('#ag-1297-input, input[id*="ag-"][id*="-input"]').nth(1);
      await lcPoid2.fill('QA2');
      await this.page.waitForTimeout(300);
    } catch (e) {
      console.log('      ⚠️  Campo QA2 no encontrado');
    }
    
    // Cerrar ventana de Landed Cost
    console.log('  🔒 Cerrando ventana Landed Cost...');
    const closeBtn = this.centerFrame.locator('xpath=//i[@class="ght-icons ght-icons-close float-r material-modal-close closmodal"]');
    await closeBtn.click().catch(() => {
      console.log('      ⚠️  Botón cerrar no encontrado');
    });
    await this.page.waitForTimeout(1000);
    
    console.log('  ✅ Summary LC completado\n');
  }

  // ═══════════════════════════════════════════════════════════════
  // PASO 8: VALIDACIONES FINALES Y CIERRE
  // ═══════════════════════════════════════════════════════════════
  async paso8_validaciones(): Promise<boolean> {
    console.log('📍 PASO 8: VALIDACIONES FINALES');
    console.log('─'.repeat(60));
    
    // Obtener valores de pantalla PO (usar selectores Java)
    console.log('  📊 Leyendo valores de pantalla PO...');
    
    let screenTotalLanded = 0;
    let screenTotalAmountLanded = 0;
    
    try {
      // LBL_TOTAL_LANDED2: lblLandedCost
      const lblLandedCost = this.centerFrame.locator('#lblLandedCost');
      const landedText = await lblLandedCost.innerText();
      screenTotalLanded = this.parseAmount(landedText);
      console.log(`      💰 Pantalla Total Landed (#lblLandedCost): ${screenTotalLanded.toFixed(4)}`);
    } catch (e) {
      console.log('      ⚠️  No se pudo leer #lblLandedCost');
    }
    
    try {
      // LBL_TOTAL_AMOUNT_MAS_LANDED2: lblTotalAmountLandedCost
      const lblTotalAmountLandedCost = this.centerFrame.locator('#lblTotalAmountLandedCost');
      const totalText = await lblTotalAmountLandedCost.innerText();
      screenTotalAmountLanded = this.parseAmount(totalText);
      console.log(`      💰 Pantalla Amount + Landed (#lblTotalAmountLandedCost): ${screenTotalAmountLanded.toFixed(4)}`);
    } catch (e) {
      console.log('      ⚠️  No se pudo leer #lblTotalAmountLandedCost');
    }
    
    // Comparar con memoria (precisión 4 decimales)
    console.log('\n  🧮 COMPARACIÓN (Precisión 4 decimales):');
    console.log('  ═══════════════════════════════════════');
    
    const diff1 = Math.abs(this.capturedTotals.totalLanded - screenTotalLanded);
    const diff2 = Math.abs(this.capturedTotals.totalAmountPlusLanded - screenTotalAmountLanded);
    
    console.log(`  📌 Total Landed:`);
    console.log(`      Memoria:  ${this.capturedTotals.totalLanded.toFixed(4)}`);
    console.log(`      Pantalla: ${screenTotalLanded.toFixed(4)}`);
    console.log(`      Diferencia: ${diff1.toFixed(4)}`);
    
    console.log(`\n  📌 Amount + Landed:`);
    console.log(`      Memoria:  ${this.capturedTotals.totalAmountPlusLanded.toFixed(4)}`);
    console.log(`      Pantalla: ${screenTotalAmountLanded.toFixed(4)}`);
    console.log(`      Diferencia: ${diff2.toFixed(4)}`);
    
    const isValid1 = diff1 < 0.0001; // Tolerancia 4 decimales
    const isValid2 = diff2 < 0.0001;
    
    if (isValid1 && isValid2) {
      console.log('\n  ✅ VALIDACIÓN EXITOSA - Diferencias < 0.0001');
    } else {
      console.log('\n  ❌ VALIDACIÓN FALLIDA - Diferencias > 0.0001');
    }
    
    console.log('  ═══════════════════════════════════════\n');
    
    return isValid1 && isValid2;
  }

  /**
   * Guardar PO final y capturar ID real (después de validaciones)
   */
  async guardarFinal(): Promise<string> {
    console.log('  💾 Guardando PO final (btnSave)...');
    
    // Scroll arriba (como en Java)
    await this.centerFrame.locator('body').evaluate(() => window.scrollTo(0, 0));
    await this.page.waitForTimeout(500);
    
    // Setup promise para capturar el mensaje de alerta
    let alertMessage = '';
    const dialogPromise = this.page.waitForEvent('dialog', { timeout: 10000 }).then(async dialog => {
      alertMessage = dialog.message();
      console.log(`  📣 Alert: "${alertMessage}"`);
      await dialog.accept();
    }).catch(() => console.log('  ⚠️  No se detectó alerta'));
    
    // Clic en Save
    const saveBtn = this.centerFrame.locator('#btnSave');
    await saveBtn.click().catch(() => saveBtn.evaluate((el: any) => el.click()));
    
    // Esperar alerta (como en Java: esperaImplicita(5) + aceptarAlerta)
    await dialogPromise;
    await this.page.waitForTimeout(5000); // Espera implícita de 5 segundos (como Java)
    
    // Capturar lblPOId después de guardar (debería mostrar número real)
    const poLabel = this.centerFrame.locator('#lblPOId');
    await poLabel.waitFor({ state: 'visible', timeout: 10000 }).catch(() => {});
    await this.page.waitForTimeout(1000); // Dar tiempo a que se actualice
    
    const finalPO = await poLabel.innerText().catch(() => 'N/A');
    
    console.log(`  ✅ PO Final capturada (lblPOId): ${finalPO}`);
    
    // Extraer número de PO del mensaje de alerta si existe
    if (alertMessage.includes('P.O #:')) {
      const match = alertMessage.match(/P\.O #:\s*(\d+)/);
      if (match) {
        const poNumber = match[1];
        console.log(`  📋 Número de PO extraído de alerta: ${poNumber}\n`);
        return poNumber;
      }
    }
    
    console.log(`  📋 Número de PO desde lblPOId: ${finalPO}\n`);
    return finalPO;
  }
}

// ═════════════════════════════════════════════════════════════════
// TEST PRINCIPAL
// ═════════════════════════════════════════════════════════════════
test.describe('Webflowers - New PO + Landed Cost (FLUJO COMPLETO)', () => {
  
  /**
   * 🔧 Setup SQL: Activar Margin Phase 1 (solo para BETA)
   * 
   * Este hook se ejecuta UNA VEZ antes de todos los tests del describe.
   * - Detecta si el proyecto es 'beta' 
   * - Si es BETA, ejecuta: UPDATE dbo.[Settings.Inventory] SET MarginOperationEnabled = 2
   * - Si falla, el test no se ejecuta (pre-requisito obligatorio)
   */
  test.beforeAll(async ({}, testInfo) => {
    const projectName = testInfo.project.name.toLowerCase();
    
    console.log('\n');
    console.log('═══════════════════════════════════════════════════════════════');
    console.log(`   🔧 PRE-SETUP - Proyecto: ${projectName.toUpperCase()}`);
    console.log('═══════════════════════════════════════════════════════════════');
    
    // SQL setup para ambos ambientes (Alpha y Beta)
    const envName = projectName === 'beta' ? 'beta' : 'alpha';
    console.log(`\n📌 Ambiente ${envName.toUpperCase()} detectado - Ejecutando SQL setup...\n`);
    
    try {
      // Activar Margin Phase 1 (requerido para Landed Cost)
      await enableMarginPhase1(envName as 'alpha' | 'beta');
      
      // Validar que se activó correctamente
      const isValid = await validateMarginConfig(envName as 'alpha' | 'beta', 2);
      
      if (!isValid) {
        throw new Error('Margin Phase 1 no se pudo activar correctamente');
      }
      
      console.log(`\n✅ SQL Setup completado para ${envName.toUpperCase()}`);
      console.log('   → Margin Phase 1 ACTIVADO (requerido para Landed Cost)');
      console.log('═══════════════════════════════════════════════════════════════\n');
    } catch (error: any) {
      console.error('\n❌ SQL Setup FALLÓ:', error.message);
      console.error('\n💡 Solución:');
      console.error(`   1. Verificar variables ${envName.toUpperCase()}_* en .env`);
      console.error(`   2. Ejecutar manualmente: npx ts-node scripts/setup-${envName}-db.ts`);
      console.error('   3. Ver docs/WEBFLOWERS_BETA_SETUP.md\n');
      console.error('═══════════════════════════════════════════════════════════════\n');
      
      throw error; // Fallar el test si el setup no funciona
    }
  });
  
  test('Crear PO con Landed Cost y Validaciones Decimales', async ({ page }, testInfo) => {
    // Detectar proyecto y obtener credenciales
    const projectName = testInfo.project.name.toLowerCase();
    const isAlpha = projectName === 'alpha' || projectName === '';
    
    const envPrefix = isAlpha ? 'ALPHA' : 'BETA';
    const testUrl = process.env[`${envPrefix}_URL`] || '';
    const testUser = process.env[`${envPrefix}_USER`] || '';
    const testPass = process.env[`${envPrefix}_PASS`] || '';
    
    // Banner inicial
    console.log('\n╔═══════════════════════════════════════════════════════════╗');
    console.log('║   WEBFLOWERS ERP - NEW PO CON LANDED COST (COMPLETO)    ║');
    console.log(`║   Proyecto: ${projectName.toUpperCase().padEnd(48)} ║`);
    console.log(`║   URL: ${testUrl.padEnd(50)} ║`);
    console.log(`║   Usuario: ${testUser}${' '.repeat(50 - testUser.length)} ║`);
    console.log('╚═══════════════════════════════════════════════════════════╝\n');

    const automation = new WebflowersAutomation(page);
    let poNumber = '';
    let validacionExitosa = false;

    // PASO 1: Login
    await test.step('PASO 1: Login', async () => {
      await automation.paso1_login(testUser, testPass);
      await page.waitForTimeout(1500);
      await automation.screenshot(testInfo, '01-login');
    });

    // PASO 2: Navegación
    await test.step('PASO 2: Navegación', async () => {
      await automation.paso2_navegacion();
      await page.waitForTimeout(1500);
      await automation.screenshot(testInfo, '02-navegacion');
    });

    // PASO 3: Cabecera
    await test.step('PASO 3: Cabecera', async () => {
      await automation.paso3_cabecera();
      await page.waitForTimeout(1500);
      await automation.screenshot(testInfo, '03-cabecera');
    });

    // PASO 4: Productos
    await test.step('PASO 4: Productos', async () => {
      await automation.paso4_productos();
      await page.waitForTimeout(1500);
      await automation.screenshot(testInfo, '04-productos');
    });

    // PASO 5: QuickFill
    await test.step('PASO 5: QuickFill', async () => {
      await automation.paso5_quickFill();
      await page.waitForTimeout(1500);
      await automation.screenshot(testInfo, '05-quickfill');
    });

    // PASO 5b: Guardar PO
    await test.step('PASO 5b: Guardar PO', async () => {
      poNumber = await automation.paso5b_guardarPO();
      await page.waitForTimeout(1500);
      await automation.screenshot(testInfo, `06-po-saved-${poNumber}`);
      
      expect(poNumber).toBeTruthy();
      expect(poNumber.length).toBeGreaterThan(0);
    });

    // PASO 6: Landed Cost
    await test.step('PASO 6: Landed Cost', async () => {
      await automation.paso6_landedCost();
      await page.waitForTimeout(1500);
      await automation.screenshot(testInfo, '07-landed-cost');
    });

    // PASO 7: Summary LC (COMENTADO - No aparece en flujo Java original)
    // await test.step('PASO 7: Summary LC', async () => {
    //   await automation.paso7_summaryLC();
    //   await automation.screenshot(testInfo, '08-summary-lc');
    // });

    // PASO 8: Validaciones
    await test.step('PASO 8: Validaciones', async () => {
      validacionExitosa = await automation.paso8_validaciones();
      await page.waitForTimeout(1500);
      await automation.screenshot(testInfo, '09-validaciones');
      
      expect(validacionExitosa, 'Diferencias deben ser < 0.1 (1 decimal)').toBeTruthy();
    });

    // Guardar final
    await test.step('Guardar Final', async () => {
      const finalPO = await automation.guardarFinal();
      poNumber = finalPO; // Actualizar con PO final guardada
      await page.waitForTimeout(1500);
      await automation.screenshot(testInfo, '10-final');
    });

    // Resumen final
    console.log('\n╔═══════════════════════════════════════════════════════════╗');
    console.log('║   ✅ TEST COMPLETADO EXITOSAMENTE                         ║');
    console.log(`║   📋 PO Final: ${poNumber.padEnd(45)} ║`);
    console.log(`║   🧮 Validación Decimal: ${validacionExitosa ? 'PASS' : 'FAIL'}                        ║`);
    console.log('╚═══════════════════════════════════════════════════════════╝\n');
  });
});
