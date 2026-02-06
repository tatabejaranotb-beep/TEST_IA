import { defineConfig, devices } from '@playwright/test';
import * as dotenv from 'dotenv';

// Cargar variables de entorno desde .env
dotenv.config();

/**
 * Configuración de Playwright para múltiples ambientes
 * Ver: https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  testDir: './tests',
  
  /* Timeout por test */
  timeout: 30000,
  
  /* Timeout para aserciones (expect) */
  expect: {
    timeout: 10000
  },
  
  /* Ejecutar tests en paralelo */
  fullyParallel: true,
  
  /* No permitir .only en CI */
  forbidOnly: !!process.env.CI,
  
  /* Reintentos solo en CI */
  retries: process.env.CI ? 2 : 0,
  
  /* Workers: auto en local, 2 en CI */
  workers: process.env.CI ? 2 : undefined,
  
  /* Reporters */
  reporter: [
    ['html', { outputFolder: 'playwright-report', open: 'never' }],
    ['json', { outputFile: 'test-results/results.json' }],
    ['list']
  ],
  
  /* Configuración compartida */
  use: {
    /* Traces solo en primer retry */
    trace: 'on-first-retry',
    
    /* Screenshots: off porque las tomamos manualmente con attach */
    screenshot: 'off',
    
    /* Videos solo si falla */
    video: 'retain-on-failure',
    
    /* Timeout para acciones individuales */
    actionTimeout: 10000,
    
    /* Timeout para navegación */
    navigationTimeout: 30000,
    
    /* Viewport consistente */
    viewport: { width: 1280, height: 720 },
  },

  /* Configuración por ambiente (proyectos) */
  projects: [
    {
      name: 'alpha',
      use: {
        ...devices['Desktop Chrome'],
        baseURL: process.env.ALPHA_URL,
        // SlowMo: delay entre acciones (ms) - útil para demos y debugging
        // Usar: SLOW_MO=500 npx playwright test --project=alpha --headed
        launchOptions: {
          slowMo: parseInt(process.env.SLOW_MO || '0'),
        },
        // Storage state para reutilizar autenticación
        // storageState: 'auth/alpha-auth.json'
      }
    },

    {
      name: 'beta',
      use: {
        ...devices['Desktop Chrome'],
        baseURL: process.env.BETA_URL,
        launchOptions: {
          slowMo: parseInt(process.env.SLOW_MO || '0'),
        },
        // storageState: 'auth/beta-auth.json'
      }
    },

    {
      name: 'prod',
      use: {
        ...devices['Desktop Chrome'],
        baseURL: process.env.PROD_URL,
        launchOptions: {
          slowMo: parseInt(process.env.SLOW_MO || '0'),
        },
        // storageState: 'auth/prod-auth.json'
      }
    }

    /* Opcional: Tests en otros navegadores
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'], baseURL: process.env.ALPHA_URL }
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'], baseURL: process.env.ALPHA_URL }
    }
    */
  ],

  /* Opcional: Servidor de desarrollo local
  webServer: {
    command: 'npm run start',
    url: 'http://localhost:3000',
    reuseExistingServer: !process.env.CI,
  }
  */
});
