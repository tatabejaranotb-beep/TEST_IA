import { test, expect } from '@playwright/test';
import { LoginPage } from '../src/pages/LoginPage';
import { NewPOPage } from '../src/pages/NewPOPage';
import { ProductSearchModal } from '../src/pages/ProductSearchModal';
import { QuickFillModal } from '../src/pages/QuickFillModal';
import { LandedCostModal } from '../src/pages/LandedCostModal';
import { POReceivingPage } from '../src/pages/POReceivingPage';
import { getCredentials } from '../src/helpers/auth';
import { setupPerformanceMonitoring } from '../src/helpers/metrics';
import { enableMarginPhase1, validateMarginConfig } from '../src/helpers/database';
import receivingData from '../src/data/po-receiving.data.json';

/**
 * ═════════════════════════════════════════════════════════════════
 * WEBFLOWERS ERP - PO RECEIVING FLOWERS (FLUJO END-TO-END COMPLETO)
 * ═════════════════════════════════════════════════════════════════
 * 
 * 🎯 OBJETIVO: Automatizar ciclo completo de compra y recepción
 * 
 * 📋 FLUJO COMPLETO:
 * 1. Login (usando LoginPage + getCredentials)
 * 2. Navegación: Procurement → Products → New PO
 * 3. Creación de PO:
 *    - Vendor: Florexpo Central
 *    - Carrier: Florexpo
 *    - Reference: QA-PO-Receiving-Test
 *    - Due Date: Fecha actual
 *    - Products: 2 productos "Rose"
 *    - QuickFill: COSTCO WHOLESALE, 10 boxes, $12
 * 4. Landed Cost:
 *    - Asignar códigos a productos
 *    - Validar totales
 * 5. Guardar PO y capturar número
 * 6. Navegación: Inventory → Flowers → PO Receiving
 * 7. Búsqueda de PO por número
 * 8. Proceso de recepción:
 *    - Clic en Receive
 *    - Clic en Autofill
 *    - Clic en Print (Receive boxes)
 *    - Clic en Save (Accept P.O)
 * 9. Validaciones:
 *    - Mensaje: "Purchase Order Received Successfully!"
 *    - Marca de agua visible (imgPOReceived)
 * 
 * 🔧 SQL PRE-SETUP:
 * - Activa automáticamente Margin Phase 1 en Alpha y Beta antes de ejecutar
 * - Query: UPDATE dbo.[Settings.Inventory] SET MarginOperationEnabled = 2
 * 
 * ⚡ EJECUCIÓN:
 * - Alpha (por defecto): npx playwright test po-receiving-flowers.spec.ts --headed
 * - Beta: npx playwright test po-receiving-flowers.spec.ts --headed --project=beta
 * - Con UI: npx playwright test po-receiving-flowers.spec.ts --ui
 * 
 * 📊 REPORTE:
 * - Ver HTML: npx playwright show-report
 * - Capturas de pantalla en cada paso crítico
 * - Métricas de performance al finalizar
 * 
 * ═════════════════════════════════════════════════════════════════
 */

test.describe('Webflowers - PO Receiving Flowers (End-to-End)', () => {
  
  /**
   * 🔧 Setup SQL: Activar Margin Phase 1 ANTES de los tests
   */
  test.beforeAll(async ({}, testInfo) => {
    const projectName = testInfo.project.name.toLowerCase();
    const envName = projectName === 'beta' ? 'beta' : 'alpha';
    
    console.log('\n╔═══════════════════════════════════════════════════════════╗');
    console.log(`║   🔧 PRE-SETUP SQL - ${envName.toUpperCase()}${' '.repeat(40 - envName.length)} ║`);
    console.log('╚═══════════════════════════════════════════════════════════╝');
    
    try {
      await enableMarginPhase1(envName as 'alpha' | 'beta');
      const isValid = await validateMarginConfig(envName as 'alpha' | 'beta', 2);
      
      if (!isValid) {
        throw new Error('Margin Phase 1 no se activó correctamente');
      }
      
      console.log(`✅ Margin Phase 1 ACTIVADO en ${envName.toUpperCase()}`);
      console.log('═════════════════════════════════════════════════════════════\n');
    } catch (error: any) {
      console.error(`\n❌ SQL Setup falló: ${error.message}`);
      console.error(`💡 Ejecutar: npx ts-node scripts/config-landed-cost.ts --env=${envName} --entity-id=2\n`);
      throw error;
    }
  });
  
  test('Crear PO con Landed Cost y Recibir en Inventory', async ({ page }, testInfo) => {
    // ══════════════════════════════════════════════════════════════
    // CONFIGURACIÓN E INICIALIZACIÓN
    // ══════════════════════════════════════════════════════════════
    const projectName = testInfo.project.name || 'alpha';
    const credentials = getCredentials(projectName);
    const testData = receivingData[projectName as keyof typeof receivingData];
    const metrics = setupPerformanceMonitoring(page, {
      slowThreshold: 2000,
      logSlowRequests: true
    });
    
    let poNumber = ''; // Variable para almacenar número de PO
    
    // Banner inicial
    console.log('\n╔═══════════════════════════════════════════════════════════╗');
    console.log('║   WEBFLOWERS ERP - PO RECEIVING FLOWERS                  ║');
    console.log(`║   Ambiente: ${projectName.toUpperCase()}${' '.repeat(47 - projectName.length)} ║`);
    console.log(`║   URL: ${credentials.baseUrl.substring(0, 48).padEnd(48)} ║`);
    console.log('╚═══════════════════════════════════════════════════════════╝\n');
    
    // Inicializar Page Objects
    const loginPage = new LoginPage(page);
    const newPOPage = new NewPOPage(page);
    const productSearchModal = new ProductSearchModal(page);
    const quickFillModal = new QuickFillModal(page);
    const landedCostModal = new LandedCostModal(page);
    const poReceivingPage = new POReceivingPage(page);
    
    // ══════════════════════════════════════════════════════════════
    // FASE 1: CREACIÓN DE PO
    // ══════════════════════════════════════════════════════════════
    
    // ══════════════════════════════════════════════════════════════
    // PASO 1: LOGIN
    // ══════════════════════════════════════════════════════════════
    await test.step('01 - Login to Webflowers', async () => {
      console.log('\n📍 FASE 1: CREACIÓN DE PO');
      console.log('═'.repeat(60));
      console.log('\n📍 PASO 1: LOGIN');
      console.log('─'.repeat(60));
      
      await loginPage.navigate('/');
      
      // Detectar MFA (común en Beta)
      const mfaPresent = await page.locator('text=/MFA|Two.Factor|Verification/i').count() > 0;
      if (mfaPresent) {
        console.log('🔐 MFA detectado - Complete manualmente');
        await page.pause();
      }
      
      await loginPage.login(credentials.email, credentials.password);
      await page.waitForTimeout(3000);
      
      await loginPage.screenshot('01-login-success');
      console.log('✅ Login completado\n');
    });
    
    // ══════════════════════════════════════════════════════════════
    // PASO 2: NAVEGACIÓN A NEW PO
    // ══════════════════════════════════════════════════════════════
    await test.step('02 - Navigate to New PO', async () => {
      console.log('📍 PASO 2: NAVEGACIÓN A NEW PO');
      console.log('─'.repeat(60));
      
      await newPOPage.navigateToNewPO();
      await newPOPage.waitForCenterFrameReady();
      await page.waitForTimeout(2000);
      
      await newPOPage.screenshot('02-new-po-page-loaded');
      console.log('✅ Módulo New PO cargado\n');
    });
    
    // ══════════════════════════════════════════════════════════════
    // PASO 3: CABECERA DE PO
    // ══════════════════════════════════════════════════════════════
    await test.step('03 - Fill PO Header', async () => {
      console.log('📍 PASO 3: CABECERA DE PO');
      console.log('─'.repeat(60));
      
      // Vendor
      console.log(`▸ Vendor: ${testData.poCreation.vendor.name} (value=${testData.poCreation.vendor.value})`);
      await newPOPage.selectVendor(testData.poCreation.vendor.value);
      await page.waitForTimeout(1000);
      
      // Carrier
      console.log(`▸ Carrier: ${testData.poCreation.carrier.searchText}`);
      await newPOPage.selectCarrier(testData.poCreation.carrier.searchText);
      await page.waitForTimeout(1000);
      
      // Reference
      console.log(`▸ Reference: ${testData.poCreation.reference}`);
      await newPOPage.fillReference(testData.poCreation.reference);
      await page.waitForTimeout(500);
      
      // Due Date (fecha actual)
      console.log('▸ Due Date: Fecha actual');
      await newPOPage.setDueDate();
      await page.waitForTimeout(500);
      
      await newPOPage.screenshot('03-po-header-filled');
      console.log('✅ Cabecera completada\n');
    });
    
    // ══════════════════════════════════════════════════════════════
    // PASO 4: AGREGAR PRODUCTOS
    // ══════════════════════════════════════════════════════════════
    await test.step('04 - Add Products via QuickSearch', async () => {
      console.log('📍 PASO 4: AGREGAR PRODUCTOS');
      console.log('─'.repeat(60));
      
      await newPOPage.openQuickSearch();
      await page.waitForTimeout(1000);
      await newPOPage.screenshot('04a-quicksearch-modal-opened');
      
      console.log(`▸ Configurando criterio: All`);
      await productSearchModal.selectSearchBy('All');
      await page.waitForTimeout(1000);
      
      console.log(`▸ Buscando: "${testData.poCreation.searchQuery}"`);
      await productSearchModal.searchProduct(testData.poCreation.searchQuery);
      await page.waitForTimeout(2000);
      await productSearchModal.screenshot('04b-products-search-results');
      
      console.log(`▸ Seleccionando ${testData.poCreation.productsToSelect} productos`);
      await productSearchModal.selectFirstProducts(testData.poCreation.productsToSelect);
      await page.waitForTimeout(1000);
      await productSearchModal.screenshot('04c-products-selected');
      
      await productSearchModal.closeAndAddProducts();
      await page.waitForTimeout(2000);
      await newPOPage.screenshot('04d-products-added-to-po');
      
      console.log(`✅ ${testData.poCreation.productsToSelect} productos agregados\n`);
    });
    
    // ══════════════════════════════════════════════════════════════
    // PASO 5: QUICK FILL
    // ══════════════════════════════════════════════════════════════
    await test.step('05 - Apply QuickFill', async () => {
      console.log('📍 PASO 5: QUICK FILL');
      console.log('─'.repeat(60));
      
      await newPOPage.clickQuickFill();
      await page.waitForTimeout(1000);
      await newPOPage.screenshot('05a-quickfill-modal-opened');
      
      console.log(`▸ Customer: ${testData.poCreation.quickFill.customer}`);
      console.log(`▸ Boxes: ${testData.poCreation.quickFill.boxes}`);
      console.log(`▸ Cost: ${testData.poCreation.quickFill.cost}`);
      
      await quickFillModal.fillQuickFillForm(
        testData.poCreation.quickFill.customer,
        testData.poCreation.quickFill.boxes,
        testData.poCreation.quickFill.cost
      );
      await page.waitForTimeout(1000);
      
      await quickFillModal.applyQuickFill();
      await page.waitForTimeout(2000);
      
      await newPOPage.screenshot('05b-quickfill-applied');
      console.log('✅ QuickFill aplicado\n');
    });
    
    // ══════════════════════════════════════════════════════════════
    // PASO 6: GUARDAR PO Y CAPTURAR NÚMERO
    // ══════════════════════════════════════════════════════════════
    await test.step('06 - Save PO and Capture Number', async () => {
      console.log('📍 PASO 6: GUARDAR PO');
      console.log('─'.repeat(60));
      
      await newPOPage.savePO();
      await page.waitForTimeout(3000);
      
      poNumber = await newPOPage.getPONumber();
      console.log(`✅ PO CREADA: #${poNumber}`);
      
      await newPOPage.screenshot(`06-po-saved-${poNumber}`);
      console.log('');
    });
    
    // ══════════════════════════════════════════════════════════════
    // PASO 7: LANDED COST
    // ══════════════════════════════════════════════════════════════
    await test.step('07 - Add Landed Cost', async () => {
      console.log('📍 PASO 7: LANDED COST');
      console.log('─'.repeat(60));
      
      // Abrir ventana Landed Cost (nueva pestaña)
      console.log('💰 Abriendo ventana Landed Cost...');
      const [landedCostPage] = await Promise.all([
        page.context().waitForEvent('page'),
        newPOPage.clickLandedCost()
      ]);
      
      await landedCostPage.waitForLoadState('networkidle', { timeout: 15000 }).catch(() => {});
      await landedCostPage.waitForTimeout(3000);
      await newPOPage.screenshot('07a-landed-cost-window-opened');
      
      // Cambiar contexto a LandedCostModal con la nueva página
      const landedCostModalWithPage = new LandedCostModal(landedCostPage);
      
      console.log('▸ Asignando Landed Cost a productos');
      
      // Producto 1: Checkbox 1
      console.log('  - Producto 1: Marcando checkbox 1');
      await landedCostModalWithPage.checkProducts([1]);
      await landedCostPage.waitForTimeout(1000);
      
      await landedCostModalWithPage.clickApplyToAll();
      await landedCostPage.waitForTimeout(2000);
      
      await landedCostModalWithPage.searchLandedCostCode(testData.poCreation.landedCost.searchQuery);
      await landedCostPage.waitForTimeout(2000);
      
      await landedCostModalWithPage.selectLine(1);
      await landedCostModalWithPage.saveAndClosePopup();
      await landedCostPage.waitForTimeout(1000);
      
      // Producto 2: Checkbox 1 y 2
      console.log('  - Producto 2: Marcando checkboxes 1 y 2');
      await landedCostModalWithPage.checkProducts([1, 2]);
      await landedCostPage.waitForTimeout(1000);
      
      await landedCostModalWithPage.clickApplyToAll();
      await landedCostPage.waitForTimeout(2000);
      
      await landedCostModalWithPage.searchLandedCostCode(testData.poCreation.landedCost.searchQuery);
      await landedCostPage.waitForTimeout(2000);
      
      await landedCostModalWithPage.selectLine(2);
      await landedCostModalWithPage.saveAndClosePopup();
      await landedCostPage.waitForTimeout(1000);
      
      // Cerrar ventana Landed Cost
      console.log('🔒 Cerrando ventana Landed Cost...');
      await landedCostPage.close();
      await page.bringToFront();
      await page.waitForTimeout(2000);
      
      await newPOPage.screenshot('07b-landed-cost-completed');
      console.log('✅ Landed Cost completado\n');
    });
    
    // ══════════════════════════════════════════════════════════════
    // FASE 2: RECEPCIÓN DE PO
    // ══════════════════════════════════════════════════════════════
    
    // ══════════════════════════════════════════════════════════════
    // PASO 8: NAVEGACIÓN A PO RECEIVING
    // ══════════════════════════════════════════════════════════════
    await test.step('08 - Navigate to PO Receiving', async () => {
      console.log('\n📍 FASE 2: RECEPCIÓN DE PO');
      console.log('═'.repeat(60));
      console.log('\n📍 PASO 8: NAVEGACIÓN A PO RECEIVING');
      console.log('─'.repeat(60));
      
      await poReceivingPage.navigateToReceiving();
      await page.waitForTimeout(2000);
      
      console.log('✅ Módulo PO Receiving cargado\n');
    });
    
    // ══════════════════════════════════════════════════════════════
    // PASO 9: BUSCAR PO
    // ══════════════════════════════════════════════════════════════
    await test.step('09 - Search for PO', async () => {
      console.log('📍 PASO 9: BUSCAR PO');
      console.log('─'.repeat(60));
      
      await poReceivingPage.searchPO(poNumber);
      console.log('✅ PO encontrada en búsqueda\n');
    });
    
    // ══════════════════════════════════════════════════════════════
    // PASO 10: PROCESO DE RECEPCIÓN
    // ══════════════════════════════════════════════════════════════
    await test.step('10 - Receive PO', async () => {
      console.log('📍 PASO 10: PROCESO DE RECEPCIÓN');
      console.log('─'.repeat(60));
      
      await poReceivingPage.receivePO();
      console.log('✅ Proceso de recepción ejecutado\n');
    });
    
    // ══════════════════════════════════════════════════════════════
    // PASO 11: VALIDAR MENSAJE DE ÉXITO
    // ══════════════════════════════════════════════════════════════
    await test.step('11 - Validate Success Message', async () => {
      console.log('📍 PASO 11: VALIDAR MENSAJE DE ÉXITO');
      console.log('─'.repeat(60));
      
      await poReceivingPage.validateSuccessMessage();
      console.log('✅ Mensaje "Purchase Order Received Successfully!" validado\n');
    });
    
    // ══════════════════════════════════════════════════════════════
    // PASO 12: VALIDAR MARCA DE AGUA
    // ══════════════════════════════════════════════════════════════
    await test.step('12 - Validate Watermark', async () => {
      console.log('📍 PASO 12: VALIDAR MARCA DE AGUA');
      console.log('─'.repeat(60));
      
      await poReceivingPage.validateWatermark();
      console.log('✅ Marca de agua (imgPOReceived) visible\n');
    });
    
    // ══════════════════════════════════════════════════════════════
    // RESUMEN FINAL
    // ══════════════════════════════════════════════════════════════
    console.log('\n╔═══════════════════════════════════════════════════════════╗');
    console.log('║   ✅ TEST COMPLETADO EXITOSAMENTE                        ║');
    console.log('╠═══════════════════════════════════════════════════════════╣');
    console.log(`║   PO Creada: #${poNumber.padEnd(45)} ║`);
    console.log(`║   Estado: RECIBIDA${' '.repeat(37)} ║`);
    console.log(`║   Ambiente: ${projectName.toUpperCase()}${' '.repeat(44 - projectName.length)} ║`);
    console.log('╚═══════════════════════════════════════════════════════════╝\n');
    
    // Métricas de performance
    metrics.printSummary();
  });
});
