# 📝 QA Execution Log & State Machine

> **🤖 Instrucción para el Agente IA**: Este es un documento vivo que DEBES leer al inicio de cada interacción y actualizar al finalizar. Mantiene el contexto entre sesiones y evita trabajo duplicado.

---

## 🚦 Estado Actual del Framework

**📅 Última Actualización:** *7 de febrero de 2026 - Configuración Predeterminada Alpha*  
**🌍 Ambiente Activo:** `🎯 Alpha (PREDETERMINADO) - https://webflowersalphambb2.azurewebsites.net/`  
**🧪 Prueba en Curso:** `Webflowers PO Creation - ✅ IMPLEMENTACIÓN COMPLETA FUNCIONAL`  
**⚙️ Configuración:** `✅ Alpha como ambiente predeterminado (npm test)`

### Estado del Proyecto

- [x] Configuración inicial (playwright.config.ts, .env, tsconfig.json)
- [x] Estructura de directorios creada
- [x] Credenciales de ambientes configuradas (Alpha, Beta, Prod)
- [x] Tests de login ejecutados exitosamente (5 passed: positivo + 4 negativos)
- [x] Screenshots funcionando y visibles en HTML report
- [x] Documentación de screenshots actualizada
- [x] Test de New PO (Purchase Order) implementado
- [x] Page Objects para flujo de compras creados
- [x] Reintentos automáticos para clicks no exitosos (hasta 2 intentos)
- [x] Manejo robusto de spinners (.working, .loading, .spinner)
- [x] Traces completas habilitadas para debugging
- [x] Ambiente Beta configurado y documentado
- [x] ⭐ **Page Object LandedCostModal.ts creado**
- [x] ⭐ **Test completo con Landed Cost (new-po-with-landed-cost.spec.ts)**
- [x] ⭐ **Validaciones de negocio implementadas (Total Amount + Total Landed = Total Amount+Landed)**
- [x] ⭐ **Validaciones de negocio implementadas (Total Amount consistency check)**
- [x] ⭐ **Datos de Landed Cost agregados a new-po.data.json**
- [x] ⭐ **Documentación completa: LANDED_COST_COMPLETE_GUIDE.md**
- [x] ⭐ **Script PowerShell: run-landed-cost-test.ps1**
- [x] ✅ **SELECTORES REALES implementados (basados en código Java Serenity)**
- [x] 🎯 **tests/webflowers-simple.spec.ts implementado y validado (PO #314488 creado en Alpha)**
- [x] 🎯 **ALPHA configurado como ambiente PREDETERMINADO (npm test ejecuta en Alpha)**


---

## 📋 Checklist de Tareas (Template para Nueva Prueba)

### Fase 1: Análisis y Planificación
- [ ] **Interpretar Requerimiento**: Entender qué flujo debe automatizarse
- [ ] **Identificar Ambiente**: ¿Alpha, Beta o Prod?
- [ ] **Validar Variables de Entorno**: Verificar que `.env` tiene las credenciales necesarias
- [ ] **Consultar Arquitectura**: Revisar `docs/ARCHITECTURE.md` para patrones existentes
- [ ] **Consultar Estándares**: Revisar `docs/STANDARDS.md` para reglas de selectores y aserciones

### Fase 2: Preparación de Datos
- [ ] **Crear/Actualizar JSON de Datos**: Archivo en `src/data/[nombre].data.json`
- [ ] **Validar Estructura JSON**: Confirmar que tiene nodos para cada ambiente (alpha, beta, prod)
- [ ] **Separar Configuración vs Datos**: Credenciales en `.env`, datos de negocio en JSON

### Fase 3: Implementación
- [ ] **Crear/Actualizar Page Object**: Clase en `src/pages/[Nombre]Page.ts`
  - Usar selectores semánticos (getByRole, getByLabel)
  - Definir locators como propiedades readonly
  - Métodos públicos para acciones de usuario
- [ ] **Crear Routine (si aplica)**: Flujo multi-página en `src/routines/[Nombre]Routine.ts`
- [ ] **Implementar Test Script**: Archivo `.spec.ts` en `tests/`
  - Importar datos del JSON
  - Configurar `test.beforeEach` para setup
  - Incluir monitoreo de métricas de red
  - Usar `page.goto('/')` (NUNCA URLs hardcodeadas)

### Fase 4: Validación
- [ ] **Ejecutar Test en Ambiente Local**: `npx playwright test --project=alpha`
- [ ] **Verificar Capturas de Pantalla**: Revisar carpeta `screenshots/`
- [ ] **Analizar Métricas de Performance**: Revisar logs de requests lentos (>2000ms)
- [ ] **Verificar Reporte HTML**: `npx playwright show-report`
- [ ] **Lint y Type Check**: `npm run lint && tsc --noEmit`

### Fase 5: Documentación
- [ ] **Actualizar este Log**: Registrar en tabla de historial abajo
- [ ] **Actualizar ARCHITECTURE.md** (si hay cambios estructurales)
- [ ] **Commitear Cambios**: Con mensaje descriptivo

---

## 📜 Historial de Cambios

| Fecha | Archivo Modificado | Acción Realizada | Resultado | Ambiente |
|-------|-------------------|------------------|-----------|----------|
| 2026-02-06 | Estructura completa | Inicialización del framework | ✅ Exitoso | N/A |
| 2026-02-06 | `package.json` | Creación con scripts y dependencias | ✅ Exitoso | N/A |
| 2026-02-06 | `.env` | Configuración de credenciales Alpha | ✅ Exitoso | Alpha |
| 2026-02-06 | `playwright.config.ts` | Configuración multi-ambiente | ✅ Exitoso | N/A |
| 2026-02-06 | `src/pages/BasePage.ts` | Clase base para Page Objects | ✅ Exitoso | N/A |
| 2026-02-06 | `src/pages/LoginPage.ts` | Page Object para Login | ✅ Exitoso | N/A |
| 2026-02-06 | `src/helpers/auth.ts` | Helper de autenticación | ✅ Exitoso | N/A |
| 2026-02-06 | `src/helpers/metrics.ts` | Helper de métricas | ✅ Exitoso | N/A |
| 2026-02-06 | `tests/login.spec.ts` | Test de login | ✅ Exitoso | Alpha |
| 2026-02-06 | `README.md` | Documentación principal | ✅ Exitoso | N/A |
| 2026-02-06 | Test ejecución | Primer test ejecutado con Playwright | ✅ 1 passed (7.7s) | Alpha |
| 2026-02-06 | Screenshots verificados | Capturas visibles en HTML report | ✅ Exitoso | Alpha |
| 2026-02-06 | `docs/ARCHITECTURE.md` | Sección "Capturas de Pantalla" agregada | ✅ Exitoso | N/A |
| 2026-02-06 | `docs/STANDARDS.md` | Sección screenshots con test.info().attach() | ✅ Exitoso | N/A |
| 2026-02-06 | `playwright.config.ts` | Habilitadas traces completas y screenshots on-failure | ✅ Exitoso | N/A |
| 2026-02-06 | `src/pages/BasePage.ts` | Método clickWithRetry() para reintentos automáticos | ✅ Exitoso | N/A |
| 2026-02-06 | `src/pages/NewPOPage.ts` | Integración de reintentos y manejo robusto de spinners | ✅ Exitoso | N/A |
| 2026-02-06 | `src/pages/ProductSearchModal.ts` | Detección múltiple de spinners y reintentos | ✅ Exitoso | N/A |
| 2026-02-06 | `.env` | Configuración de ambiente Beta (betambb.ghtcorptest.com) | ✅ Exitoso | Beta |
| 2026-02-06 | `docs/WEBFLOWERS_BETA_COMPLETE_GUIDE.md` | Guía ejecutiva completa para ambiente Beta | ✅ Exitoso | Beta |
| 2026-02-06 | `src/data/new-po.data.json` | Datos de prueba para New PO creados | ✅ Exitoso | Alpha |
| 2026-02-06 | `src/pages/NewPOPage.ts` | Page Object para Nueva Orden de Compra | ✅ Exitoso | N/A |
| 2026-02-06 | `src/pages/ProductSearchModal.ts` | Page Objects para modales de búsqueda y QuickFill | ✅ Exitoso | N/A |
| 2026-02-06 | `tests/new-po.spec.ts` | Test E2E de creación de PO con productos | ✅ Exitoso | Alpha |
| 2026-02-06 | `.github/copilot-instructions.md` | Regla #7 sobre screenshots agregada | ✅ Exitoso | N/A |
| 2026-02-06 | `docs/SCREENSHOTS_GUIDE.md` | Guía completa de screenshots creada | ✅ Exitoso | N/A |
| 2026-02-06 | Modo lento configurado | SlowMo en playwright.config.ts | ✅ Exitoso | N/A |
| 2026-02-06 | `docs/SLOW_MODE.md` | Documentación de modo lento | ✅ Exitoso | N/A |
| 2026-02-06 | `docs/QUICK_REFERENCE.md` | Referencia rápida de comandos | ✅ Exitoso | N/A |
| 2026-02-06 | `src/data/login.data.json` | Datos de prueba para login (casos positivos y negativos) | ✅ Exitoso | N/A |
| 2026-02-06 | `tests/login.spec.ts` | Tests negativos agregados (4 tests de error) | ✅ 5 passed | Alpha |
| 2026-02-06 | `src/pages/LoginPage.ts` | Selector de error mejorado | ✅ Exitoso | N/A |
| 2026-02-07 | `tests/webflowers-simple.spec.ts` | Test funcional de creación de PO (6 pasos sin Landed Cost) | ✅ 1 passed (50.1s) - PO #314488 | Alpha |
| 2026-02-07 | `package.json` | Agregado script "test" predeterminado para Alpha | ✅ Exitoso | N/A |
| 2026-02-07 | `playwright.config.ts` | Comentarios indicando Alpha como ambiente principal | ✅ Exitoso | N/A |
| 2026-02-07 | `QUICK_START.md` | Actualizado para reflejar Alpha como predeterminado | ✅ Exitoso | N/A |
| 2026-02-07 | Configuración predeterminada | 🎯 **Alpha establecido como ambiente PREDETERMINADO** | ✅ `npm test` ahora ejecuta en Alpha | Alpha |
| 2026-02-07 | `run-test.ps1` | Cambio de Beta a Alpha como predeterminado | ✅ Exitoso | Alpha |
| 2026-02-07 | `run-newpo-test.ps1` | Cambio de Beta a Alpha como predeterminado | ✅ Exitoso | Alpha |
| 2026-02-07 | `run-landed-cost-test.ps1` | Cambio de Beta a Alpha como predeterminado | ✅ Exitoso | Alpha |
| 2026-02-07 | `README.md` | 🎯 Actualizado con Alpha como ambiente principal y políticas de ejecución | ✅ Exitoso | N/A |
| 2026-02-07 | Política de Ambientes | ✅ **ESTABLECIDA: Alpha predeterminado, Beta/Prod solo bajo solicitud explícita** | ✅ Todos los scripts y documentación alineados | N/A |
| 2026-02-07 | `tests/webflowers-complete.spec.ts` | ⭐ **IMPLEMENTACIÓN COMPLETA según especificaciones detalladas** | ✅ Creado | Alpha |
| 2026-02-07 | Flujo Landed Cost | ✅ **Implementado flujo completo: btnLandedCost → selección → códigos → Summary (QA1/QA2) → validación decimal** | ✅ 8 pasos completos | Alpha |

Creación completa del framework QA con test de login para WebFlowers.
URL: https://webflowersalphambb2.azurewebsites.net
Usuario: jrendon / Contraseña: jrendonmbb (configuradas en .env)

**Actualización Screenshots**: Documentación completa actualizada para asegurar que todas las capturas usen `test.info().attach()` para visibilidad en HTML report. Se creó guía dedicada en `docs/SCREENSHOTS_GUIDE.md`.

**Modo Lento (Slow Mode)**: Configuración de `slowMo` agregada en los 3 ambientes. Scripts npm predefinidos: `test:demo`, `test:slow`, `test:very-slow`.

**Tests de Login Completos**: Se agregaron 4 tests de casos negativos:
1. ✅ Login exitoso con credenciales válidas
2. ✅ Error con credenciales inválidas (usuario y contraseña incorrectos)
3. ✅ Error con usuario incorrecto (contraseña válida)
4. ✅ Error con contraseña incorrecta (usuario válido)
5. ✅ Error con campos vacíos

Todos los tests validan el mensaje: "Invalid Log Info. Please Try Again"
```

### Tests en el Repositorio
```

2. tests/new-po.spec.ts - Suite de Nueva Orden de Compra (1 activo, 1 skip)
   - ✅ Crear PO con productos exitosamente (flujo completo E2E)
   - ⏭️ Validar campos requeridos en New PO (skip)
   
   Flujo implementado:
   - Login con credenciales de ambiente
   - Navegación: Procurement -> Products -> New PO
   - Configuración: Vendor (Florexpo Central), Carrier (Florexpo), Due Date
   - Búsqueda de productos: QuickSearch con filtro "All" -> "Rose"
   - Selección de primeros 2 productos
   - Quick Fill: Customer (COSTCO WHOLESALE), Boxes (10), Cost (12)
   - Guardado con medición de tiempo de respuesta
   - Captura de número de PO generado
   - Métricas de performance de red
   - 8 screenshots adjuntados al reporte HTML
1. tests/login.spec.ts - Suite de login con 3 tests (1 activo, 2 skip)
   - ✅ Login exitoso con credenciales válidas
   - ⏭️ Login fallido con credenciales inválidas (skip)
   - ⏭️ Validación de campos vacíos (skip)
```

### Page Objects Disponibles
```
1. src/pages/BasePage.ts - Clase base con métodos comunes
2. src/pages/LoginPage.ts - Page Object para pantalla de login
```

### Datos Disponibles
```
Ningún archivo JSON de datos aún (las credenciales están en .env)
Los datos transaccionales se agregarán según necesidad.
Pendiente: Ejecutar `file_search` para listar src/pages/*.ts
```

### Datos Disponibles
```
Pendiente: Ejecutar `file_search` para listar src/data/*.json
```

---

## 🎯 Próximos Pasos Sugeridos

### Si el Framework está Vacío:
1. Crear estructura inicial de directorios
2. Configurar `playwright.config.ts` con proyectos (alpha, beta, prod)
3. Crear `.env.example` con template de variables
4. Crear primer Page Object (`LoginPage.ts`)
5. Crear primer test (`login.spec.ts`)

### Si el Framework ya Existe:
1. Preguntar al usuario qué prueba quiere crear/modificar
2. Revisar tests existentes para reutilizar Page Objects
3. Seguir el checklist de arriba para nueva prueba

---

## 🚨 Problemas Conocidos y Limitaciones

| Problema | Descripción | Workaround | Estado |
|----------|-------------|------------|--------|
| *Ejemplo* | Timeout en login en ambiente Beta | Aumentar timeout a 60s | ✅ Resuelto |
| *Ejemplo* | Selector de botón "Guardar" cambia entre ambientes | Usar getByRole con regex flexible | ⚠️ Temporal |
| -- | -- | -- | -- |
3 (1 activo, 2 skip)
- **Tests por Ambiente**:
  - Alpha: 3 tests (Login flow)
  - Beta: 0
  - Prod: 0
- **Page Objects Creados**: 2 (BasePage, LoginPage)
- **Routines Creadas**: 0
- **Helpers**: 2 (auth.ts, metrics.ts)
- **Tests por Ambiente**:
  - Alpha: 0
  - Beta: 0
  - Prod: 0
- **Page Objects Creados**: 0
- **Routines Creadas**: 0

### Performance Promedio (Últimos 10 Runs)
```
Pendiente: Extraer de reports después de ejecutar tests
```

---

## 💡 Tips para el Agente IA

1. **Antes de crear un Page Object nuevo**, buscar si ya existe uno similar que puedas reutilizar o extender.
2. **Siempre pregunta el ambiente** antes de ejecutar tests si no está claro.
3. **Actualiza este archivo INMEDIATAMENTE** después de cada cambio significativo.
4. **Si un selector falla**, consulta `STANDARDS.md` sección 1 para ver la jerarquía correcta.
5. **Nunca adivines credenciales**: Si faltan en `.env`, pídelas al usuario.

---

## 🔗 Referencias Rápidas

- **Ejecutar Tests**: `npx playwright test --project=<ambiente>`
- **Ver Reporte**: `npx playwright show-report`
- **Modo UI**: `npx playwright test --ui`
- **Codegen (Selectores)**: `npx playwright codegen <url>`

---

## 📜 Historial de Cambios Recientes

### ✅ 7 de Febrero de 2026 (ACTUALIZACIÓN) - Selectores Reales Implementados
**Tipo:** Critical Update  
**Descripción:** Actualización de LandedCostModal.ts con selectores REALES de Webflowers basados en código Java Serenity

**Archivos Modificados:**
- `src/pages/LandedCostModal.ts` - ✅ **SELECTORES REALES implementados**
- `tests/new-po-with-landed-cost.spec.ts` - Actualizado para nuevo flujo
- `src/data/new-po.data.json` - Estructura ajustada (productIndexes + codes)

**Selectores REALES Implementados:**

```typescript
// Checkboxes productos (grilla principal)
productCheckbox1: "(//div[@ref='eContainer']//input[@ref='eInput'])[1]"
productCheckbox2: "(//div[@ref='eContainer']//input[@ref='eInput'])[2]"
productCheckbox3: "(//div[@ref='eContainer']//input[@ref='eInput'])[3]"

// Botón para abrir popup
applyButton: "#btnAddlandedCostAll"

// Campo de búsqueda de código
codeSearchInput: "//input[@ng-model='filters.CodeOrDescription']"
searchButton: "#btnQuickSearch"

// Líneas de resultados en popup
resultLine1: "(//div[@id='materialModallandeCostByLine']//div[@ref='eContainer']//div[@aria-label='Press SPACE to select this row.'])[1]"
resultLine2: "[2]"
resultLine3: "[3]"

// Botón Apply en popup
applyPopupButton: "#btnSavelandeCostByLine"

// Botón Close
closeButton: "//i[@class='ght-icons ght-icons-close float-r material-modal-close closmodal']"

// Labels de totales
totalAmountLabel: "(//label[@class='wf-label ml-1 font-weight-bold ng-binding'])[1]"
totalLandedLabel: "[2]"
totalAmountLandedLabel: "[3]"
totalAmount2Label: "#lblPurchaseOrderAmount"
```

**Flujo Actualizado:**
1. ✅ Seleccionar checkboxes de productos (BTN_CHECK_1/2/3)
2. ✅ Abrir popup con `#btnAddlandedCostAll`
3. ✅ Para cada producto:
   - Buscar código (ej: "AIR", "OCEAN")
   - Seleccionar línea de resultado
   - Aplicar con `#btnSavelandeCostByLine`
4. ✅ Cerrar popup
5. ✅ Capturar 4 totales de pantalla principal
6. ✅ Validar: Total Amount + Total Landed = Total Amount+Landed

**Validaciones Habilitadas:**
- ✅ `expect(result.validation.sumValid).toBeTruthy()` - ACTIVA
- ✅ `expect(result.validation.consistencyValid).toBeTruthy()` - ACTIVA

**Estado:** ✅ **LISTO PARA EJECUCIÓN EN BETA**

**Comando de ejecución:**
```bash
.\run-landed-cost-test.ps1 beta -UI
```

---

### ⭐ 7 de Febrero de 2026 - Implementación Landed Cost
**Tipo:** Feature Major  
**Descripción:** Implementación completa del flujo de Landed Cost con validaciones de negocio

**Archivos Creados:**
- `src/pages/LandedCostModal.ts` - Page Object para modal de Landed Cost (290+ líneas)
- `tests/new-po-with-landed-cost.spec.ts` - Test E2E completo con 10 pasos (450+ líneas)
- `docs/LANDED_COST_COMPLETE_GUIDE.md` - Documentación exhaustiva (600+ líneas)
- `run-landed-cost-test.ps1` - Script PowerShell para ejecución facilitada

**Archivos Modificados:**
- `src/data/new-po.data.json` - Agregado nodo `landedCost` con códigos por ambiente

**Funcionalidades Implementadas:**
1. ✅ Apertura de ventana/modal Landed Cost
2. ✅ Búsqueda de productos por nombre
3. ✅ Asignación de códigos por producto (índice)
4. ✅ Captura de 4 totales: Total Landed, Landed Cost, Total Amount+Landed, Amount+Landed
5. ✅ Validación de negocio 1: Total Landed vs Landed Cost (tolerancia 0.1)
6. ✅ Validación de negocio 2: Total Amount+Landed vs Amount+Landed (tolerancia 0.1)
7. ✅ Método `processLandedCostFlow()` para flujo completo automatizado
8. ✅ Manejo robusto de errores con fallback

**Validaciones de Negocio:**
```typescript
// Validación 1: Total Landed ≈ Landed Cost (precisión 1 decimal)
validateTotalLandedVsLandedCost(totals) {
  const tolerance = 0.1;
  const difference = Math.abs(totals.totalLanded - totals.landedCost);
  return difference <= tolerance;
}

// Validación 2: Total Amount+Landed ≈ Amount+Landed (precisión 1 decimal)
validateTotalAmountLandedVsAmountLanded(totals) {
  const tolerance = 0.1;
  const difference = Math.abs(totals.totalAmountLanded - totals.amountLanded);
  return difference <= tolerance;
}
```

**Telemetría Agregada:**
- ⏱️ Medición de tiempo del bloque Landed Cost (esperado ~15s)
- 📸 Screenshot `10_Landed_Cost_Processed` o `10_Landed_Cost_ERROR`
- 📋 6 anotaciones adicionales en reporte (totales + validaciones)
- 🎯 Logging detallado con emojis para cada operación

**⚠️ IMPORTANTE - Acción Requerida:**
Los selectores en `LandedCostModal.ts` son **GENÉRICOS** y deben actualizarse con IDs reales:
```typescript
// GENÉRICO (actual):
this.landedCostButton = this.centerFrame.locator('button:has-text("Landed Cost"), #btnLandedCost').first();

// REAL (a implementar con Playwright Inspector):
this.landedCostButton = this.centerFrame.locator('#btnActualLandedCostID');
```

**Comando para identificar selectores reales:**
```bash
npx playwright codegen https://betambb.ghtcorptest.com/
```

**Ejecución:**
```bash
# Con script PowerShell
.\run-landed-cost-test.ps1 beta

# Con Playwright directo
npx playwright test new-po-with-landed-cost.spec.ts --project=beta --ui
```

**Impacto:** Test E2E ahora cubre flujo completo de Purchase Order incluyendo costos de desembarque y validaciones financieras críticas.

---

### 6 de Febrero de 2026 - Optimización New PO Flow
**Tipo:** Enhancement  
**Descripción:** Mejora de resiliencia con reintentos y manejo robusto de spinners

**Cambios:**
- Reintentos automáticos para clicks (hasta 2 intentos)
- Espera inteligente de spinners (.working, .loading, .spinner)
- Traces completas habilitadas para debugging
- Capturas de pantalla en todos los pasos críticos

---

- **Ver Reporte**: `npx playwright show-report`
- **Modo UI**: `npx playwright test --ui`
- **Debug**: `npx playwright test --debug`
- **Codegen**: `npx playwright codegen <url> --load-storage=auth.json`

---

**🤖 Recordatorio Final para el Agente**: Lee la sección "Estado Actual" al inicio de cada interacción. Actualiza la tabla "Historial de Cambios" y "Última Acción Realizada" al terminar.
