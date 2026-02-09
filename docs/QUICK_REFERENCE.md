# ⚡ Quick Reference - Comandos de Ejecución

> Guía rápida de comandos más usados

---

## 🚀 Ejecución Básica

```bash
# Test normal (headless, rápido)
npm run test:alpha

# Test con interfaz visible (para observar)
npm run test:headed

# Test interactivo (con controles UI)
npm run test:ui
```

---

## 🐢 Modo Lento (Slow Mode)

```bash
# Modo demo en Alpha (por defecto, perfecto para mostrar)
npm run test:demo

# Modo demo en Beta (solo bajo solicitud explícita)
npm run test:demo:beta

# Modo lento (500ms entre acciones)
npm run test:slow

# Modo muy lento (1000ms entre acciones)
npm run test:very-slow

# Personalizado
cross-env SLOW_MO=600 npx playwright test --project=alpha --headed

# Windows PowerShell (alternativa sin cross-env)
$env:SLOW_MO=600; npx playwright test --project=alpha --headed
```

📚 **Ver guía completa**: [docs/SLOW_MODE.md](SLOW_MODE.md)

---

## 🎯 Tests Específicos

```bash
# Solo login
npx playwright test login.spec.ts --project=alpha

# Solo un test dentro del archivo
npx playwright test login.spec.ts:10 --project=alpha

# Con interfaz visible
npx playwright test login.spec.ts --project=alpha --headed

# En modo lento
SLOW_MO=800 npx playwright test login.spec.ts --project=alpha --headed
```

---

## 🌍 Por Ambiente

```bash
# Alpha (desarrollo - por defecto)
npm run test:alpha

# Beta (staging - solo bajo solicitud)
npm run test:beta

# Prod (producción)
npm run test:prod
```

**Modo Demo por Ambiente:**
```bash
# Demo en Alpha (por defecto - 800ms slow motion)
npm run test:demo

# Demo en Beta (solo bajo solicitud explícita - 800ms slow motion)
npm run test:demo:beta
```

> **💡 Nota**: Alpha es el ambiente por defecto. Beta solo se usa cuando se solicita explícitamente.

---

## 🔍 Debug

```bash
# Modo debug (pausa en cada paso)
npm run test:debug

# Debug de test específico
npx playwright test login.spec.ts --debug

# Con slow mode
cross-env SLOW_MO=1000 npx playwright test login.spec.ts --debug --project=alpha
```

---

## 📊 Reportes

```bash
# Ver último reporte HTML
npm run report

# Generar nuevo reporte después de tests
npx playwright test --reporter=html && npm run report
```

---

## 🧰 Utilidades

```bash
# Generar selectores (codegen)
npm run codegen

# Verificar sintaxis (lint)
npm run lint

# Verificar tipos TypeScript
npm run type-check

# Instalar navegadores
npm run install:browsers
```

---

## 💡 Combinaciones Útiles

### Demo para Cliente (Alpha)
```bash
npm run test:demo
# Tests lentos (800ms) con interfaz visible en Alpha
```

### Demo para Cliente (Beta - bajo solicitud)
```bash
npm run test:demo:beta
# Tests lentos (800ms) con interfaz visible en Beta
# Incluye SQL setup automático para Landed Cost
```

### Debug de Fallo
```bash
cross-env SLOW_MO=1000 npx playwright test login.spec.ts --debug --project=alpha
# Modo debug + lento para analizar problema
```

### Test con Video
```bash
cross-env SLOW_MO=800 npx playwright test --project=alpha --headed --video=on
# Graba video con pausas visibles
```

### Test Repetido
```bash
npx playwright test login.spec.ts --project=alpha --repeat-each=3
# Ejecuta 3 veces para detectar fallos intermitentes
```

---

## 📝 Variables de Entorno Útiles

```bash
# Control de velocidad (cross-platform con cross-env)
cross-env SLOW_MO=500 npx playwright test --headed

# Windows PowerShell (alternativa)
$env:SLOW_MO=500; npx playwright test --headed

# Ambiente específico (se lee automáticamente del .env)
cross-env PROJECT_NAME=alpha npx playwright test

# Headless explícito
cross-env HEADLESS=true npx playwright test --project=alpha

# Timeout personalizado
cross-env PWTEST_TIMEOUT=60000 npx playwright test
```

---

## 🎬 Ejemplos Reales

### Ejecutar Login en Modo Demo
```bash
cross-env SLOW_MO=800 npx playwright test login.spec.ts --project=alpha --headed
```

### Ver Todos los Tests en Alpha
```bash
npm run test:alpha
```

### Debug Interactivo
```bash
npm run test:ui
```

### Test Específico + Reporte
```bash
npx playwright test login.spec.ts --project=alpha && npm run report
```

---

## 🌹 Webflowers - New PO con Landed Cost

### Ejecución en Alpha (Por Defecto)
```bash
# Demo mode - perfecto para mostrar el flujo completo
npm run test:demo

# SQL setup se ejecuta AUTOMÁTICAMENTE
# Incluye: Login → PO → QuickFill → Landed Cost → Validaciones
```

### Ejecución en Beta (Solo bajo solicitud explícita)
```bash
# Demo mode en Beta
npm run test:demo:beta

# SQL setup se ejecuta AUTOMÁTICAMENTE
# Activa Margin Phase 1 antes de ejecutar el test
```

### Setup SQL Manual (Solo si falla el automático)
```bash
# Alpha
npx ts-node scripts/setup-alpha-db.ts

# Beta
npx ts-node scripts/setup-beta-db.ts
```

### Ver Reporte con Screenshots
```bash
# Después de ejecutar el test
npx playwright show-report

# Si puerto 9323 está ocupado
npx playwright show-report --port=9329
```

**📚 Ver guía completa**: [docs/WEBFLOWERS_BETA_SETUP.md](WEBFLOWERS_BETA_SETUP.md)

---

**Más información**: [docs/SLOW_MODE.md](SLOW_MODE.md) | [README.md](../README.md)
