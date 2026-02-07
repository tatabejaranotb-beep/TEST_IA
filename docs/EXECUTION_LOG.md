# 📝 QA Execution Log & State Machine

> **🤖 Instrucción para el Agente IA**: Este es un documento vivo que DEBES leer al inicio de cada interacción y actualizar al finalizar. Mantiene el contexto entre sesiones y evita trabajo duplicado.

---

## 🚦 Estado Actual del Framework

**📅 Última Actualización:** *6 de febrero de 2026 - 09:00*  
**🌍 Ambiente Activo:** `Beta (WebFlowers) - https://betambb.ghtcorptest.com/`  
**🧪 Prueba en Curso:** `New PO Flow - ✅ Optimizado con Reintentos y Manejo Robusto de Spinners`  
**⚙️ Configuración:** `✅ Completa + Traces Habilitadas`

### Estado del Proyecto

- [x] Configuración inicial (playwright.config.ts, .env, tsconfig.json)
- [x] Estructura de directorios creada
- [x] Credenciales de ambientes configuradas
- [x] Tests de login ejecutados exitosamente (5 passed: positivo + 4 negativos)
- [x] Screenshots funcionando y visibles en HTML report
- [x] Documentación de screenshots actualizada
- [x] Test de New PO (Purchase Order) implementado
- [x] Page Objects para flujo de compras creados
- [x] Reintentos automáticos para clicks no exitosos (hasta 2 intentos)
- [x] Manejo robusto de spinners (.working, .loading, .spinner)
- [x] Traces completas habilitadas para debugging
- [x] Ambiente Beta configurado y documentado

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
- **Debug**: `npx playwright test --debug`
- **Codegen**: `npx playwright codegen <url> --load-storage=auth.json`

---

**🤖 Recordatorio Final para el Agente**: Lee la sección "Estado Actual" al inicio de cada interacción. Actualiza la tabla "Historial de Cambios" y "Última Acción Realizada" al terminar.
