import { enableMarginPhase1, validateMarginConfig, testConnection } from '../src/helpers/database';

/**
 * 🔧 SCRIPT DE SETUP SQL PARA ALPHA
 * ===================================
 * 
 * Este script configura la base de datos de Alpha para soportar Landed Cost.
 * 
 * REQUERIMIENTOS:
 * - Variables ALPHA_* configuradas en .env
 * - Paquete mssql instalado: npm install mssql
 * - Acceso a red corporativa (Azure SQL Server)
 * 
 * EJECUCIÓN:
 * npx ts-node scripts/setup-alpha-db.ts
 * 
 * NOTA: Normalmente no necesitas ejecutar esto manualmente.
 * El test `webflowers-complete.spec.ts` ejecuta el setup automáticamente.
 */

async function setupAlphaDB() {
  console.log('\n╔═══════════════════════════════════════════════════════════════╗');
  console.log('║   🔧 SETUP SQL - AMBIENTE ALPHA                              ║');
  console.log('╚═══════════════════════════════════════════════════════════════╝\n');

  try {
    // ═══ PASO 1: TEST DE CONEXIÓN ═══
    console.log('📌 PASO 1/3: Probando conexión a base de datos...\n');
    const connected = await testConnection('alpha');
    
    if (!connected) {
      throw new Error('No se pudo conectar a la BD Alpha');
    }
    
    console.log('   ✅ Conexión establecida exitosamente\n');

    // ═══ PASO 2: ACTIVAR MARGIN PHASE 1 ═══
    console.log('📌 PASO 2/3: Activando Margin Phase 1...\n');
    console.log('   → Query: UPDATE dbo.[Settings.Inventory] SET MarginOperationEnabled = 2\n');
    
    await enableMarginPhase1('alpha');
    
    console.log('   ✅ Margin Phase 1 activado\n');

    // ═══ PASO 3: VALIDAR CONFIGURACIÓN ═══
    console.log('📌 PASO 3/3: Validando configuración...\n');
    
    const isValid = await validateMarginConfig('alpha', 2);
    
    if (!isValid) {
      throw new Error('Validación falló - MarginOperationEnabled != 2');
    }
    
    console.log('   ✅ Configuración validada (MarginOperationEnabled = 2)\n');

    // ═══ RESUMEN ═══
    console.log('╔═══════════════════════════════════════════════════════════════╗');
    console.log('║   ✅ SETUP COMPLETADO EXITOSAMENTE                           ║');
    console.log('╚═══════════════════════════════════════════════════════════════╝\n');
    console.log('🎯 Próximo paso: Ejecutar test con npm run test:demo\n');
    
    process.exit(0);
  } catch (error: any) {
    // ═══ MANEJO DE ERRORES ═══
    console.error('\n╔═══════════════════════════════════════════════════════════════╗');
    console.error('║   ❌ SETUP FALLÓ                                             ║');
    console.error('╚═══════════════════════════════════════════════════════════════╝\n');
    console.error(`💥 Error: ${error.message}\n`);
    
    // Diagnóstico según el tipo de error
    if (error.code === 'ENOTFOUND' || error.code === 'ETIMEDOUT') {
      console.error('🔍 PROBLEMA DE RED:\n');
      console.error('   1. Verifica que estás conectado a la red corporativa');
      console.error('   2. Verifica la variable ALPHA_SERVIDOR_BD en .env');
      console.error('   3. Prueba conectividad: Test-NetConnection 260601.database.windows.net -Port 1433\n');
    } else if (error.message.includes('Login failed')) {
      console.error('🔐 PROBLEMA DE AUTENTICACIÓN:\n');
      console.error('   1. Verifica ALPHA_USER_BD en .env');
      console.error('   2. Verifica ALPHA_PASS_BD en .env');
      console.error('   3. Contacta al equipo de DevOps para verificar credenciales\n');
    } else if (error.message.includes('ALPHA_')) {
      console.error('⚙️  PROBLEMA DE CONFIGURACIÓN:\n');
      console.error('   1. Asegúrate de que el archivo .env existe en la raíz del proyecto');
      console.error('   2. Verifica que todas las variables ALPHA_* están definidas:');
      console.error('      - ALPHA_SERVIDOR_BD');
      console.error('      - ALPHA_BD');
      console.error('      - ALPHA_USER_BD');
      console.error('      - ALPHA_PASS_BD\n');
    } else {
      console.error('📖 TROUBLESHOOTING GENERAL:\n');
      console.error('   1. Revisa el archivo .env');
      console.error('   2. Verifica que mssql está instalado: npm install mssql');
      console.error('   3. Consulta docs/WEBFLOWERS_BETA_SETUP.md\n');
    }
    
    console.error('═══════════════════════════════════════════════════════════════\n');
    process.exit(1);
  }
}

// Ejecutar setup
setupAlphaDB();
