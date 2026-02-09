# ⚡ One-Pager - Ejecución Rápida

> **Objetivo**: Ejecutar el test de automatización de New PO en menos de 5 minutos

---

## 🎯 Lo Que Necesitas Saber

### ¿Qué hace este test?
Automatiza la creación completa de una **Purchase Order (PO)** en Webflowers ERP:
- ✅ Login automático
- ✅ Navegación por menús
- ✅ Selección de Vendor/Carrier/Fecha
- ✅ Búsqueda y selección de productos
- ✅ Llenado de formularios (QuickFill)
- ✅ Guardado y captura de número de PO

**Tiempo**: ~55 segundos | **Resultado**: PO creada exitosamente

---

## 🚀 Inicio Rápido (3 Pasos)

### Paso 1: Instalar (Solo Primera Vez)
```powershell
cd C:\GitHub\DemoQA-playwright
npm install
npx playwright install chromium --with-deps
```

### Paso 2: Configurar Credenciales (Solo Primera Vez)
```powershell
# Copiar template
Copy-Item .env.example .env

# Editar con tus credenciales
notepad .env
```

En `.env`, llenar:
```env
BETA_BASE_URL=https://beta.webflowers.com
BETA_USERNAME=tu_usuario@example.com
BETA_PASSWORD=tu_password
```

### Paso 3: Ejecutar Test
```powershell
# Con navegador visible (recomendado)
npx playwright test new-po-real.spec.ts --project=beta --headed

# O modo demo (lento, perfecto para presentaciones)
npm run test:demo -- new-po-real.spec.ts
```

---

## ✅ ¿Cómo Sé que Funcionó?

### En la Terminal Verás:
```
✅ Login completado
✅ Navegación completada
✅ Vendor y Carrier seleccionados
✅ Productos agregados a la PO
✅ QuickFill completado
✅ PO guardada exitosamente
📋 PO GENERADA: New Order

══════════════════════════════════════
│   TEST COMPLETADO EXITOSAMENTE    │
══════════════════════════════════════
```

### Ver Reporte Visual:
```powershell
npm run report
```

Abrirá un reporte HTML con:
- 📸 Screenshots de cada paso
- ⏱️ Tiempos de ejecución
- ✅ Estado de cada validación

---

## 🎬 Comandos Más Usados

```powershell
# Ver navegador mientras ejecuta
npx playwright test new-po-real.spec.ts --project=beta --headed

# Modo lento (para demos)
npm run test:demo -- new-po-real.spec.ts

# Ver último reporte
npm run report

# Ejecutar todos los tests
npm run test:beta
```

---

## 🌍 Cambiar de Ambiente

```powershell
# Beta (Staging - recomendado)
npx playwright test new-po-real.spec.ts --project=beta --headed

# Alpha (Desarrollo)
npx playwright test new-po-real.spec.ts --project=alpha --headed

# Prod (Producción - con cuidado!)
npx playwright test new-po-real.spec.ts --project=prod --headed
```

Asegúrate de tener las credenciales correctas en `.env` para cada ambiente.

---

## ❓ Problemas Comunes

### Error: "BETA_BASE_URL is not defined"
**Solución**: Falta configurar `.env`
```powershell
Copy-Item .env.example .env
notepad .env
# Llenar variables BETA_*
```

### Error: "Timeout exceeded"
**Solución**: Aumentar timeout
```powershell
npx playwright test new-po-real.spec.ts --project=beta --timeout=180000
```

### Error: "Executable doesn't exist"
**Solución**: Instalar navegadores
```powershell
npx playwright install chromium --with-deps
```

---

## 📚 ¿Necesitas Más Info?

- **Guía completa**: [GETTING_STARTED.md](GETTING_STARTED.md)
- **Comandos rápidos**: [QUICK_REFERENCE.md](QUICK_REFERENCE.md)
- **Arquitectura**: [ARCHITECTURE.md](ARCHITECTURE.md)

---

## 🎓 Cheat Sheet

```powershell
# 🏃 Ejecución rápida
npx playwright test new-po-real.spec.ts --project=beta --headed

# 🐢 Modo demo (lento)
npm run test:demo -- new-po-real.spec.ts

# 📊 Ver reporte
npm run report

# 🔍 Debug
npx playwright test new-po-real.spec.ts --project=beta --debug

# 🔧 Verificar sintaxis
npm run lint
```

---

**¡Eso es todo! Ya puedes ejecutar tests automatizados.** 🚀

*¿Dudas? Revisa [GETTING_STARTED.md](GETTING_STARTED.md)*
