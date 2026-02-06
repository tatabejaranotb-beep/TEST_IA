# 🧪 QA Automation Framework - Playwright + TypeScript

Framework de automatización de pruebas para WebFlowers usando Playwright y TypeScript.

## 📋 Requisitos Previos

- Node.js 18+ 
- npm o yarn
- Git

## 🚀 Instalación

### 1. Clonar el repositorio
```bash
git clone <repository-url>
cd QA
```

### 2. Instalar dependencias
```bash
npm install
```

### 3. Instalar navegadores de Playwright
```bash
npx playwright install --with-deps
```

### 4. Configurar variables de entorno
```bash
# Copiar el archivo de ejemplo
cp .env.example .env

# Editar .env con tus credenciales reales
nano .env
```

## 🧪 Ejecutar Pruebas

### Comandos Principales

```bash
# Ejecutar todas las pruebas en ambiente Alpha
npm run test:alpha

# Ejecutar en modo UI (interactivo)
npm run test:ui

# Ejecutar en modo headed (ver navegador)
npm run test:headed

# Ejecutar con debug (paso a paso)
npm run test:debug

# Modo lento para demos y observación
npm run test:demo          # 800ms entre acciones
npm run test:slow          # 500ms entre acciones
npm run test:very-slow     # 1000ms entre acciones

# Ver reporte HTML de última ejecución
npm run report

# Generar selectores con codegen
npm run codegen https://webflowersalphambb2.azurewebsites.net
```

📚 **Ver más opciones**: [docs/QUICK_REFERENCE.md](docs/QUICK_REFERENCE.md) | [docs/SLOW_MODE.md](docs/SLOW_MODE.md)

### Ejecutar Tests Específicos

```bash
# Un solo test file
npx playwright test login.spec.ts --project=alpha

# Un solo test específico
npx playwright test login.spec.ts:10 --project=alpha

# Tests que coincidan con un patrón
npx playwright test --grep "login" --project=alpha
```

## 📁 Estructura del Proyecto

```
QA/
├── .github/
│   └── copilot-instructions.md    # Instrucciones para IA
├── docs/
│   ├── ARCHITECTURE.md            # Arquitectura del framework
│   ├── STANDARDS.md               # Estándares de código
│   ├── EXECUTION_LOG.md           # Log de ejecución
│   ├── SCREENSHOTS_GUIDE.md       # Guía de capturas de pantalla
│   ├── SLOW_MODE.md               # Guía de modo lento
│   ├── QUICK_REFERENCE.md         # Referencia rápida de comandos
│   └── PROPUESTAS_MEJORA.md       # Análisis de mejoras
├── src/
│   ├── pages/                     # Page Objects
│   │   ├── BasePage.ts
│   │   └── LoginPage.ts
│   ├── helpers/                   # Utilidades
│   │   ├── auth.ts
│   │   └── metrics.ts
│   ├── routines/                  # Flujos multi-página
│   └── data/                      # Datos de prueba (JSON)
│       └── login.data.json        # Datos de login (válidos e inválidos)
├── tests/
│   ├── setup/                     # Setup global
│   └── login.spec.ts              # 5 tests: 1 positivo + 4 negativos
├── .env                           # Variables de entorno (NO commitear)
├── .env.example                   # Template de variables
├── playwright.config.ts           # Configuración de Playwright
```
├── package.json
└── tsconfig.json
```

## 🏗️ Arquitectura

Este framework sigue el patrón **Page Object Model (POM)** con separación estricta de:

- **Configuración** (.env): URLs, credenciales
- **Datos** (JSON): Datos de prueba
- **Código** (TS): Lógica de automatización

Ver [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) para más detalles.

## 📚 Documentación

- [ARCHITECTURE.md](docs/ARCHITECTURE.md) - Arquitectura detallada del framework
- [STANDARDS.md](docs/STANDARDS.md) - Estándares de código y mejores prácticas
- [EXECUTION_LOG.md](docs/EXECUTION_LOG.md) - Log de ejecución y estado actual
- [SCREENSHOTS_GUIDE.md](docs/SCREENSHOTS_GUIDE.md) - Guía completa de capturas de pantalla
- [SLOW_MODE.md](docs/SLOW_MODE.md) - Cómo usar el modo lento para demos
- [QUICK_REFERENCE.md](docs/QUICK_REFERENCE.md) - Referencia rápida de comandos
- [Playwright Docs](https://playwright.dev/docs/intro) - Documentación oficial

## 🧪 Tests Actuales

### Login Flow (5 tests) ✅
1. ✅ **Login exitoso** - Credenciales válidas, redirección a dashboard
2. ✅ **Error credenciales inválidas** - Usuario y contraseña incorrectos
3. ✅ **Error usuario incorrecto** - Usuario no existe (contraseña válida)
4. ✅ **Error contraseña incorrecta** - Usuario válido con contraseña errónea
5. ✅ **Error campos vacíos** - Sin credenciales

Todos los casos de error validan el mensaje: `"Invalid Log Info. Please Try Again"`

**Datos de prueba**: [src/data/login.data.json](src/data/login.data.json)

## 🎯 Ambientes

El framework soporta 3 ambientes:

- **Alpha** (Desarrollo): `npm run test:alpha`
- **Beta** (Staging): `npm run test:beta`
- **Prod** (Producción): `npm run test:prod`

## 🤝 Contribuir

1. Antes de crear un test, leer [docs/STANDARDS.md](docs/STANDARDS.md)
2. Seguir las convenciones de nombrado
3. Actualizar [docs/EXECUTION_LOG.md](docs/EXECUTION_LOG.md)
4. Ejecutar lint: `npm run lint`
5. Ejecutar type-check: `npm run type-check`

## 🐛 Troubleshooting

### Error: Credenciales faltantes
```
Solución: Verificar que el archivo .env existe y tiene todas las variables
```

### Tests fallan por timeout
```
Solución: Aumentar timeout en playwright.config.ts o verificar conectividad
```

### Selectores no encontrados
```
Solución: Usar codegen para generar selectores correctos:
npm run codegen https://webflowersalphambb2.azurewebsites.net
```

## 📞 Soporte

Para dudas o problemas, consultar la documentación en `docs/` o revisar los logs en `test-results/`.

---

**Última actualización:** Febrero 2026  
**Versión:** 1.0.0  
**Mantenedor:** QA Team
