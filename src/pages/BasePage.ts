import { Page } from '@playwright/test';
import { test } from '@playwright/test';

/**
 * Clase base para todos los Page Objects
 * Contiene métodos comunes reutilizables
 */
export class BasePage {
  /**
   * Constructor
   * @param page - Instancia de Page de Playwright
   */
  constructor(protected page: Page) {}
  
  /**
   * Navega a una ruta específica usando la baseURL configurada
   * @param path - Ruta relativa (ej. '/login', '/products')
   */
  async navigate(path: string) {
    await this.page.goto(path);
  }
  
  /**
   * Toma una captura de pantalla con nombre personalizado y la adjunta al reporte
   * @param name - Nombre descriptivo para la captura
   * @param fullPage - Si debe capturar página completa (default: true)
   */
  async screenshot(name: string, fullPage: boolean = true) {
    const timestamp = Date.now();
    const screenshotPath = `screenshots/${name}-${timestamp}.png`;
    
    // Tomar la captura
    const screenshot = await this.page.screenshot({ 
      path: screenshotPath,
      fullPage 
    });
    
    // Adjuntar al reporte de Playwright (para que aparezca en el HTML report)
    await test.info().attach(name, {
      body: screenshot,
      contentType: 'image/png'
    });
    
    return screenshotPath;
  }
  
  /**
   * Espera a que la red esté inactiva (sin requests pendientes)
   * @param options - Opciones de configuración
   * @param options.timeout - Timeout en ms (default: 5000)
   * @param options.throwOnTimeout - Si debe fallar en timeout (default: false)
   */
  async waitForNetworkIdle(options: { timeout?: number; throwOnTimeout?: boolean } = {}) {
    const { timeout = 5000, throwOnTimeout = false } = options;
    
    try {
      await this.page.waitForLoadState('networkidle', { timeout });
    } catch (error) {
      if (throwOnTimeout) {
        throw error;
      }
      // Si no se requiere excepción, simplemente continuar
      console.warn(`⚠️ Network idle timeout after ${timeout}ms - continuing anyway`);
    }
  }
  
  /**
   * Espera a que el DOM esté completamente cargado
   */
  async waitForDOMReady() {
    await this.page.waitForLoadState('domcontentloaded');
  }
  
  /**
   * Obtiene el título de la página actual
   */
  async getPageTitle(): Promise<string> {
    return await this.page.title();
  }
  
  /**
   * Obtiene la URL actual
   */
  async getCurrentURL(): Promise<string> {
    return this.page.url();
  }
  
  /**
   * Espera un tiempo específico (usar solo cuando sea absolutamente necesario)
   * @param ms - Milisegundos a esperar
   * @deprecated Preferir esperas basadas en eventos (waitForSelector, etc.)
   */
  async wait(ms: number) {
    await this.page.waitForTimeout(ms);
  }
}
