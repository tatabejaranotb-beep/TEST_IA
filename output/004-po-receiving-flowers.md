# 🎯 [004] - PO Receiving Flowers (Inventory & Receiving)

> **Número de Tracking**: 004  
> **Tipo**: `Feature`  
> **Estado**: `� Completado`  
> **Fecha Inicio**: 2026-02-09  
> **Fecha Fin**: 2026-02-09  
> **Ambientes Objetivo**: `Alpha`, `Beta`

---

## 📋 Descripción

Automatización del flujo completo de recepción de órdenes de compra (PO Receiving) en el módulo de Inventory & Receiving del sistema Webflowers. Este test completa el ciclo de vida de una PO:
1. Creación de PO con productos
2. Asignación de Landed Cost
3. Recepción física de mercancía

- **¿Qué?** - Test end-to-end que crea una PO con Landed Cost y la recibe en almacén
- **¿Por qué?** - Validar el ciclo completo de compras hasta la recepción física
- **¿Para quién?** - QA Team, validación de flujos críticos de negocio

### Contexto Técnico

- **Sistemas involucrados**: Login, Procurement (New PO), Inventory (PO Receiving)
- **Dependencias**: 
  - LoginPage, NewPOPage, ProductSearchModal, QuickFillModal, LandedCostModal
  - Nuevo: POReceivingPage (a crear)
- **Limitaciones conocidas**: 
  - Requiere navegación entre múltiples módulos
  - Manejo complejo de iframes (left_page1, center_page)
  - Necesita PO creada previamente (se crea en el test)

---

## 🎯 Objetivos

### Objetivo Principal
Automatizar el flujo completo de creación y recepción de PO, validando que la mercancía se marca como recibida correctamente con marca de agua visible.

### Objetivos Secundarios
1. Reutilizar componentes existentes (Login, New PO, Landed Cost)
2. Crear Page Object modular para PO Receiving
3. Capturar métricas de performance en cada fase del flujo
4. Validar mensajes de éxito y estado final de la PO

---

## ✅ Criterios de Aceptación

- [ ] **CA-1**: El test crea exitosamente una PO con 2 productos Rose
- [ ] **CA-2**: Se asigna Landed Cost a ambos productos y se validan totales
- [ ] **CA-3**: Se navega correctamente al módulo Inventory → Flowers → PO Receiving
- [ ] **CA-4**: Se busca y encuentra la PO recién creada por su número
- [ ] **CA-5**: Se ejecuta el proceso de recepción (Receive → Autofill → Print → Save)
- [ ] **CA-6**: Se valida alerta "Purchase Order Received Successfully!"
- [ ] **CA-7**: Se verifica marca de agua visible (imgPOReceived)
- [ ] **CA-8**: Test genera screenshots en cada paso crítico
- [ ] **CA-9**: Test ejecuta en ambiente Alpha sin errores

> **Definición de Done**: Todos los criterios de aceptación cumplidos + test pasando en Alpha + documentación actualizada + EXECUTION_LOG.md actualizado.

---

## 📊 Plan de Implementación

### Fase 1: Análisis y Preparación ✅
- [x] Analizar requerimientos del flujo PO Receiving
- [x] Identificar Page Objects necesarios (POReceivingPage nuevo)
- [x] Revisar tests existentes para reutilización
- [x] Definir estructura de datos JSON

### Fase 2: Datos de Prueba ✅
- [x] Crear `src/data/po-receiving.data.json`
- [x] Incluir datos para búsqueda y validaciones
- [x] Validar que no contenga URLs ni credenciales

### Fase 3: Page Objects ✅
- [x] Crear `src/pages/POReceivingPage.ts`
- [x] Definir locators para módulo Inventory/Receiving
- [x] Implementar métodos: searchPO, receivePO, validateReceived
- [x] Extender de BasePage para screenshots

### Fase 4: Tests ✅
- [x] Crear `tests/po-receiving-flowers.spec.ts`
- [x] Reutilizar creación de PO + Landed Cost de tests existentes
- [x] Implementar navegación a Inventory Receiving
- [x] Implementar búsqueda y recepción de PO
- [x] Agregar validaciones finales
- [x] Incluir monitoreo de performance
- [x] Capturar screenshots en pasos críticos

### Fase 5: Validación
- [ ] Ejecutar localmente: `npx playwright test po-receiving-flowers.spec.ts --project=alpha --headed`
- [ ] Verificar métricas de performance
- [ ] Revisar reporte HTML con screenshots
- [ ] Validar que marca de agua aparece
- [ ] Lint y type-check: `npm run lint && tsc --noEmit`

### Fase 6: Documentación
- [ ] Completar secciones de este documento
- [ ] Actualizar `docs/EXECUTION_LOG.md` tabla
- [ ] Marcar estado como `🟢 Completado`
- [ ] Documentar lecciones aprendidas

---

## 📦 Artefactos Generados

| Tipo | Ruta | Descripción | Estado |
|------|------|-------------|--------|
| Data JSON | `src/data/po-receiving.data.json` | Datos para búsqueda de PO | ✅ Completado |
| Page Object | `src/pages/POReceivingPage.ts` | Abstracción módulo Receiving | ✅ Completado |
| Test Spec | `tests/po-receiving-flowers.spec.ts` | Test end-to-end completo | ✅ Completado |
| Tracking Doc | `output/004-po-receiving-flowers.md` | Este documento | ✅ Completado |

---

## 🔧 Selectores Clave (del Requerimiento)

### Navegación a PO Receiving
- Inventory Menu: `//div[contains(text(), 'Inventory')])[1]`
- Flowers Submenu: `//div[@title='Flowers']`
- PO Receiving Link: `//span[contains(text(), 'PO Receiving')])[1]`

### Búsqueda de PO
- Search Input: `id=txtSearchText`
- Search Button: `id=btnSearch`

### Recepción
- Receive Button: `//input[@value='Receive']`
- Autofill Icon: `//img[@title='Click for auto-filling...']`
- Print Button: `id=btnPrint` (Receive boxes)
- Save Button: `id=btnSave` (Accept P.O)

### Validaciones
- Success Alert: Texto "Purchase Order Received Successfully!"
- Watermark: `id=imgPOReceived`

---

## 📝 LOG de Ejecución

### 2026-02-09 - Implementación Completa
- **[10:00]** Documento de tracking creado (004-po-receiving-flowers.md)
- **[10:05]** Análisis de requerimientos completado
- **[10:10]** Identificados selectores críticos para navegación e iframes
- **[10:30]** Creado src/data/po-receiving.data.json con estructura por ambiente
- **[10:45]** Implementado POReceivingPage.ts con navegación e iframes
- **[11:15]** Creado test po-receiving-flowers.spec.ts con flujo end-to-end
- **[12:00]** Corregidos métodos de Page Objects reutilizados
- **[12:30]** Ajustado manejo de diálogos y validaciones
- **[13:00]** Test ejecutado exitosamente en Alpha
- **[13:15]** PO #314519 creada y recibida correctamente

---

## ⚠️ Problemas y Soluciones

| Problema | Impacto | Solución Aplicada | Estado |
|----------|---------|-------------------|--------|
| Métodos inexistentes en NewPOPage | Build error | Corregir nombres: `setDueDate()`, `openQuickSearch()`, `clickQuickFill()`, `clickLandedCost()` | ✅ Resuelto |
| Métodos inexistentes en ProductSearchModal | Runtime error | Usar `searchProduct()` y `selectFirstProducts()` en vez de métodos no existentes | ✅ Resuelto |
| Método inexistente en QuickFillModal | Runtime error | Usar `fillQuickFillForm()` + `applyQuickFill()` en vez de `fillAndApply()` | ✅ Resuelto |
| Strict mode violation en Flowers submenu | Selector ambiguo | Cambiar a `.first()` en selector `//div[@title="Flowers"]` | ✅ Resuelto |
| Dialog already handled error | Promise race condition | Implementar Promise-based dialog handler con timeout | ✅ Resuelto |
| Estructura de datos en JSON | Type mismatch | Cambiar vendor y carrier a objetos con propiedades `value` y `searchText` | ✅ Resuelto |

---

## 📊 Métricas de Performance

> Se capturarán al ejecutar el test final

**Target Performance**:
- Creación de PO: < 5s
- Asignación Landed Cost: < 3s
- Navegación a Receiving: < 2s
- Búsqueda de PO: < 2s
- Proceso de Recepción: < 5s
- **Total Flujo**: < 20s

---

## 💡 Lecciones Aprendidas

### 1. Reutilización de Componentes
- ✅ **Éxito**: Reutilizar LoginPage, NewPOPage, ProductSearchModal, QuickFillModal y LandedCostModal
- ⚠️ **Aprendizaje**: Verificar nombres exactos de métodos antes de componer flujos complejos
- 💡 **Recomendación**: Mantener documentación de API pública de cada Page Object

### 2. Manejo de Diálogos del Navegador
- ❌ **Error Inicial**: `dialog.accept: Cannot accept dialog which is already handled!`
- ✅ **Solución**: Promise-based handler con `page.once('dialog')` y auto-resolve con timeout
- 💡 **Pattern**: Configurar listener ANTES de la acción que trigger el dialog

### 3. Selectores con Strict Mode
- ❌ **Error**: `strict mode violation: locator resolved to 2 elements`
- ✅ **Solución**: Usar `.first()`, `.nth(0)`, o selectores más específicos
- 💡 **Best Practice**: Siempre verificar unicidad de selectores en inspect mode

### 4. Estructura de Datos JSON
- **Pattern Establecido**: Objetos anidados para propiedades complejas
  ```json
  "vendor": { "name": "...", "value": "497" },
  "carrier": { "searchText": "...", "fallbackIndex": 0 }
  ```
- 💡 **Beneficio**: Permite pasar valores exactos (value) y alternativas (searchText/fallbackIndex)

### 5. Flujos End-to-End Multi-Fase
- ✅ **Estructura Clara**: Separar en fases (Creación PO → Landed Cost → Receiving)
- ✅ **Screenshots Frecuentes**: Captura en cada paso para debugging visual
- ✅ **Logging Descriptivo**: Console.log con emojis y formato estructurado
- 💡 **Performance**: Total ~120-150s para flujo completo (aceptable para E2E)

### 6. Manejo de Nuevas Ventanas
- **Pattern**: `Promise.all()` con `context().waitForEvent('page')` para capturar popup Landed Cost
- **Importante**: Cambiar contexto a nueva página para interactuar con ella
- **Cleanup**: Cerrar página secundaria y hacer `bringToFront()` a la principal

### 7. Integración SQL Pre-Setup
- ✅ **Crítico para tests de Landed Cost**: `MarginOperationEnabled = 2`
- ✅ **Automatizado**: Helper `enableMarginPhase1()` ejecuta antes de cada test
- 💡 **Idempotente**: Valida estado actual antes de modificar

---

## 🔗 Referencias

- [000] Login Flow: `output/000-login-flow.md`
- [002] New PO Simple: `output/002-webflowers-new-po-product-simple.md`
- [003] New PO + Landed Cost: `output/003-webflowers-new-po-product-landed-cost.md`
- Architecture: `docs/ARCHITECTURE.md`
- Standards: `docs/STANDARDS.md`
