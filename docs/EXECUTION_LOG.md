# 📝 QA Execution Log & State Machine

> **🤖 Instrucción para el Agente IA**: Este es un documento vivo que DEBES leer al inicio de cada interacción y actualizar al finalizar. Mantiene el contexto entre sesiones y evita trabajo duplicado.

---

## 🚦 Estado Actual del Framework

**📅 Última Actualización:** *Pendiente de primera ejecución*  
**🌍 Ambiente Activo:** `Ninguno`  
**🧪 Prueba en Curso:** `Ninguna`  
**⚙️ Configuración:** `Pendiente`

### Estado del Proyecto

- [ ] Configuración inicial (playwright.config.ts, .env, tsconfig.json)
- [ ] Estructura de directorios creada
- [ ] Credenciales de ambientes configuradas
- [ ] Primer test ejecutado exitosamente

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
| *Ejemplo* | `tests/login.spec.ts` | Creación de test de login | ✅ Exitoso | Alpha |
| *Ejemplo* | `src/pages/ProductPage.ts` | Agregar método deleteProduct() | ✅ Exitoso | N/A |
| *Ejemplo* | `src/data/producto.data.json` | Actualizar precios de productos | ✅ Exitoso | N/A |
| -- | -- | -- | -- | -- |

---

## 🔍 Contexto Actual (Memoria de Sesión)

### Última Acción Realizada
```
Ninguna acción registrada aún.
Esperando primer comando del usuario.
```

### Tests en el Repositorio
```
Pendiente: Ejecutar `file_search` para listar *.spec.ts
```

### Page Objects Disponibles
```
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

---

## 📊 Métricas del Framework

### Cobertura de Tests (Actualizar Manualmente)
- **Total de Tests**: 0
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
