#!/usr/bin/env node
/**
 * Script Post-Procesador del Reporte HTML de Playwright
 * Inyecta estilos CSS personalizados para:
 * - Mostrar screenshots en tamaño grande por defecto
 * - Agregar funcionalidad de zoom al hacer clic
 * - Mejorar la presentación visual del reporte
 * 
 * Uso: node scripts/enhance-report.js
 */

const fs = require('fs');
const path = require('path');

const REPORT_DIR = path.join(__dirname, '..', 'playwright-report');
const STYLES_FILE = path.join(__dirname, '..', 'playwright-report-styles.css');
const INDEX_FILE = path.join(REPORT_DIR, 'index.html');

// JavaScript para expandir imágenes al hacer clic
const ZOOM_SCRIPT = `
<script>
(function() {
  console.log('🎨 Aplicando mejoras visuales al reporte...');
  
  // Esperar a que el DOM esté listo
  function init() {
    const images = document.querySelectorAll('.attachment-body img, img[data-testid="test-result-image-attachment"]');
    console.log('📸 Imágenes encontradas:', images.length);
    
    images.forEach((img, index) => {
      // Forzar tamaño grande inmediato
      img.style.maxWidth = '100%';
      img.style.width = '100%';
      img.style.height = 'auto';
      img.style.minHeight = '600px';
      img.style.display = 'block';
      img.style.margin = '20px auto';
      img.style.boxShadow = '0 4px 12px rgba(0,0,0,0.3)';
      img.style.borderRadius = '8px';
      img.style.objectFit = 'contain';
      img.style.background = '#f5f5f5';
      
      // Agregar data-index para identificación
      img.setAttribute('data-img-index', index);
      
      // Hacer clic para expandir A PANTALLA COMPLETA
      img.addEventListener('click', function(e) {
        e.stopPropagation();
        expandImage(this);
      });
      
      // Agregar título informativo
      const title = img.closest('.attachment')?.querySelector('.attachment-header')?.textContent || 'Screenshot';
      img.setAttribute('title', '🔍 Clic para ampliar a PANTALLA COMPLETA: ' + title);
    });
    
    // Forzar containers a ancho completo
    document.querySelectorAll('.attachment').forEach(att => {
      att.style.width = '100%';
      att.style.maxWidth = '100%';
      att.style.margin = '30px 0';
      att.style.padding = '20px';
    });
    
    console.log('✅ Imágenes configuradas en TAMAÑO GRANDE');
  }
  
  function expandImage(img) {
    // Crear overlay
    const overlay = document.createElement('div');
    overlay.className = 'image-overlay';
    overlay.style.cssText = \`
      position: fixed;
      top: 0;
      left: 0;
      width: 100vw;
      height: 100vh;
      background: rgba(0,0,0,0.9);
      z-index: 9998;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
    \`;
    
    // Crear imagen expandida
    const expandedImg = document.createElement('img');
    expandedImg.src = img.src;
    expandedImg.style.cssText = \`
      max-width: 95vw;
      max-height: 95vh;
      width: auto;
      height: auto;
      box-shadow: 0 8px 32px rgba(0,0,0,0.8);
      border-radius: 8px;
      cursor: zoom-out;
    \`;
    
    overlay.appendChild(expandedImg);
    document.body.appendChild(overlay);
    
    // Cerrar al hacer clic
    overlay.addEventListener('click', function() {
      document.body.removeChild(overlay);
    });
    
    // Cerrar con ESC
    const closeOnEsc = (e) => {
      if (e.key === 'Escape' && document.body.contains(overlay)) {
        document.body.removeChild(overlay);
        document.removeEventListener('keydown', closeOnEsc);
      }
    };
    document.addEventListener('keydown', closeOnEsc);
  }
  
  // Ejecutar al cargar
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
  
  console.log('✅ Mejoras visuales aplicadas');
})();
</script>
`;

function enhanceReport() {
  console.log('🎨 Mejorando reporte HTML de Playwright...\n');
  
  // Verificar que existe el reporte
  if (!fs.existsSync(INDEX_FILE)) {
    console.error('❌ ERROR: No se encontró el reporte HTML');
    console.error(`   Ruta esperada: ${INDEX_FILE}`);
    console.error('   Ejecuta primero: npx playwright test\n');
    process.exit(1);
  }
  
  // Leer HTML original
  let html = fs.readFileSync(INDEX_FILE, 'utf8');
  console.log('📄 Reporte original cargado');
  
  // Leer CSS personalizado
  let customCSS = '';
  if (fs.existsSync(STYLES_FILE)) {
    customCSS = fs.readFileSync(STYLES_FILE, 'utf8');
    console.log('🎨 Estilos personalizados cargados');
  } else {
    console.warn('⚠️  Archivo de estilos no encontrado:', STYLES_FILE);
  }
  
  // Verificar si ya tiene mejoras aplicadas
  if (html.includes('<!-- PLAYWRIGHT REPORT ENHANCED -->')) {
    console.log('ℹ️  El reporte ya tiene mejoras aplicadas\n');
    return;
  }
  
  // Inyectar CSS personalizado antes de </head>
  const cssTag = `
<!-- PLAYWRIGHT REPORT ENHANCED -->
<style>
/* ========================================
   ESTILOS PERSONALIZADOS - SCREENSHOTS GRANDES
   ======================================== */
${customCSS}
</style>
`;
  
  html = html.replace('</head>', cssTag + '</head>');
  console.log('✅ CSS inyectado');
  
  // Inyectar JavaScript antes de </body>
  html = html.replace('</body>', ZOOM_SCRIPT + '</body>');
  console.log('✅ JavaScript inyectado');
  
  // Guardar HTML modificado
  fs.writeFileSync(INDEX_FILE, html, 'utf8');
  console.log('💾 Reporte mejorado guardado\n');
  
  console.log('╔═════════════════════════════════════════════════════════╗');
  console.log('║           REPORTE HTML MEJORADO EXITOSAMENTE           ║');
  console.log('╚═════════════════════════════════════════════════════════╝');
  console.log('');
  console.log('✨ Mejoras aplicadas:');
  console.log('   📸 Screenshots en tamaño grande por defecto');
  console.log('   🔍 Clic en imagen para expandir a pantalla completa');
  console.log('   🎨 Estilos visuales mejorados');
  console.log('   ⌨️  Presiona ESC para cerrar imagen expandida');
  console.log('');
  console.log('🌐 Para ver el reporte:');
  console.log('   npx playwright show-report');
  console.log('');
}

// Ejecutar
try {
  enhanceReport();
} catch (error) {
  console.error('❌ ERROR al mejorar reporte:', error.message);
  process.exit(1);
}
