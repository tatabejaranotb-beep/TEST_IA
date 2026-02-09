/**
 * ═════════════════════════════════════════════════════════════════
 * SETUP BETA DATABASE - SQL PRE-CONFIGURATION
 * ═════════════════════════════════════════════════════════════════
 * 
 * 🎯 PROPÓSITO:
 * Ejecutar configuración SQL requerida antes de correr tests en BETA
 * 
 * 📋 QUÉ HACE:
 * 1. Test de conexión a BD Beta
 * 2. Activar Margin Phase 1 (MarginOperationEnabled = 2)
 * 3. Validar que la configuración sea correcta
 * 
 * ⚡ EJECUCIÓN:
 * ```powershell
 * npx ts-node scripts/setup-beta-db.ts
 * ```
 * 
 * ⚠️ PREREQUISITOS:
 * - Variables BETA_* configuradas en .env
 * - Paquete mssql instalado: npm install mssql
 * - IP whitelisteada en Azure SQL Server
 * - Red corporativa conectada
 * 
 * ═════════════════════════════════════════════════════════════════
 */

import { 
  testConnection, 
  enableMarginPhase1, 
  validateMarginConfig 
} from '../src/helpers/database';

/**
 * Ejecuta el setup completo de BD para Beta
 */
async function setupBetaDB() {
  console.log('\n');
  console.log('═══════════════════════════════════════════════════════════════');
  console.log('   WEBFLOWERS BETA - DATABASE SETUP');
  console.log('═══════════════════════════════════════════════════════════════');
  console.log('\n');

  try {
    // ════════════════════════════════════════════════════════════
    // PASO 1: Test de Conexión
    // ════════════════════════════════════════════════════════════
    console.log('📌 PASO 1/3: Probando conexión a BD Beta...\n');
    
    const connected = await testConnection('beta');
    
    if (!connected) {
      throw new Error(
        '❌ No se pudo conectar a la base de datos Beta.\n' +
        '   Verifica:\n' +
        '   1. Variables BETA_* en .env\n' +
        '   2. Red corporativa conectada\n' +
        '   3. IP whitelisteada en Azure SQL Server\n' +
        '   4. Firewall no bloqueando puerto 1433'
      );
    }

    console.log('\n');

    // ════════════════════════════════════════════════════════════
    // PASO 2: Activar Margin Phase 1
    // ════════════════════════════════════════════════════════════
    console.log('📌 PASO 2/3: Activando Margin Phase 1...\n');
    
    await enableMarginPhase1('beta');
    
    console.log('\n');

    // ════════════════════════════════════════════════════════════
    // PASO 3: Validar Configuración
    // ════════════════════════════════════════════════════════════
    console.log('📌 PASO 3/3: Validando configuración final...\n');
    
    const isValid = await validateMarginConfig('beta', 2);
    
    if (!isValid) {
      throw new Error(
        '❌ Configuración inválida después del setup.\n' +
        '   MarginOperationEnabled no tiene el valor esperado (2).\n' +
        '   Contacta al equipo de DevOps.'
      );
    }

    // ════════════════════════════════════════════════════════════
    // RESUMEN FINAL
    // ════════════════════════════════════════════════════════════
    console.log('\n');
    console.log('═══════════════════════════════════════════════════════════════');
    console.log('   ✅ SETUP COMPLETADO EXITOSAMENTE');
    console.log('═══════════════════════════════════════════════════════════════');
    console.log('\n');
    console.log('🎯 Próximo paso:');
    console.log('   npm run test:demo:beta');
    console.log('\n');

    process.exit(0);

  } catch (error: any) {
    // ════════════════════════════════════════════════════════════
    // MANEJO DE ERRORES
    // ════════════════════════════════════════════════════════════
    console.error('\n');
    console.error('═══════════════════════════════════════════════════════════════');
    console.error('   ❌ SETUP FALLÓ');
    console.error('═══════════════════════════════════════════════════════════════');
    console.error('\n');
    console.error('🔴 Error:', error.message);
    console.error('\n');

    if (error.message.includes('ENOTFOUND') || error.message.includes('ETIMEDOUT')) {
      console.error('💡 Posibles soluciones:');
      console.error('   1. Verificar conectividad de red:');
      console.error('      Test-NetConnection 260601.database.windows.net -Port 1433');
      console.error('   2. Conectar a VPN corporativa si es necesario');
      console.error('   3. Verificar que el servidor BD esté en línea');
      console.error('\n');
    } else if (error.message.includes('Login failed') || error.message.includes('authentication')) {
      console.error('💡 Posibles soluciones:');
      console.error('   1. Verificar credenciales en .env:');
      console.error('      BETA_USER_BD=GsBetaUser');
      console.error('      BETA_PASS_BD=GhtQaUserAllC+--06');
      console.error('   2. Verificar que el usuario tenga permisos');
      console.error('   3. Contactar a DevOps si el problema persiste');
      console.error('\n');
    } else if (error.message.includes('incompleta')) {
      console.error('💡 Solución:');
      console.error('   1. Copiar .env.example a .env');
      console.error('   2. Completar todas las variables BETA_*');
      console.error('   3. Ver docs/WEBFLOWERS_BETA_SETUP.md para detalles');
      console.error('\n');
    }

    console.error('📚 Documentación completa:');
    console.error('   docs/WEBFLOWERS_BETA_SETUP.md');
    console.error('\n');

    process.exit(1);
  }
}

// ════════════════════════════════════════════════════════════════
// EJECUCIÓN
// ════════════════════════════════════════════════════════════════
setupBetaDB();
