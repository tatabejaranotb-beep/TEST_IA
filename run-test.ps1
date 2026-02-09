#!/usr/bin/env pwsh
# ========================================
# 🚀 Script de Ejecución: Webflowers New PO
# ========================================

Write-Host "`n" -NoNewline
Write-Host "=".PadRight(60, "=") -ForegroundColor Cyan
Write-Host " 🚀 WEBFLOWERS NEW PO - ALPHA ENVIRONMENT (PREDETERMINADO)" -ForegroundColor Cyan
Write-Host "=".PadRight(60, "=") -ForegroundColor Cyan
Write-Host ""

# Variables
$PROJECT = "alpha"  # 🎯 AMBIENTE PREDETERMINADO
$TEST_FILE = "tests/new-po.spec.ts"
$REPORT_DIR = "playwright-report"

# Verificar que existe .env
if (-not (Test-Path ".env")) {
    Write-Host "❌ ERROR: Archivo .env no encontrado" -ForegroundColor Red
    Write-Host "   Copia .env.example a .env y configura las credenciales" -ForegroundColor Yellow
    exit 1
}

# Mostrar configuración
Write-Host "📋 Configuración:" -ForegroundColor Green
Write-Host "   • Proyecto: $PROJECT (🎯 PREDETERMINADO)"
Write-Host "   • Test: $TEST_FILE"
Write-Host "   • URL: https://webflowersalphambb2.azurewebsites.net/"
Write-Host "   • Usuario: qaauto (credenciales desde .env)"
Write-Host ""

# Preguntar modo de ejecución
Write-Host "🎯 Selecciona el modo de ejecución:" -ForegroundColor Yellow
Write-Host "   1. Normal (headless)"
Write-Host "   2. Visible (headed)"
Write-Host "   3. Visible con slow motion (demo)"
Write-Host "   4. Debug mode"
Write-Host "   5. UI interactiva"
Write-Host ""

$choice = Read-Host "Opción (1-5)"

switch ($choice) {
    "1" {
        Write-Host "`n▶️  Ejecutando en modo normal (headless)..." -ForegroundColor Cyan
        npx playwright test $TEST_FILE --project=$PROJECT
    }
    "2" {
        Write-Host "`n▶️  Ejecutando en modo visible (headed)..." -ForegroundColor Cyan
        npx playwright test $TEST_FILE --project=$PROJECT --headed
    }
    "3" {
        Write-Host "`n▶️  Ejecutando con slow motion (500ms por acción)..." -ForegroundColor Cyan
        $env:SLOW_MO = "500"
        npx playwright test $TEST_FILE --project=$PROJECT --headed
        Remove-Item Env:\SLOW_MO
    }
    "4" {
        Write-Host "`n▶️  Ejecutando en modo debug..." -ForegroundColor Cyan
        npx playwright test $TEST_FILE --project=$PROJECT --debug
    }
    "5" {
        Write-Host "`n▶️  Abriendo UI interactiva..." -ForegroundColor Cyan
        npx playwright test $TEST_FILE --project=$PROJECT --ui
    }
    default {
        Write-Host "`n❌ Opción inválida" -ForegroundColor Red
        exit 1
    }
}

# Verificar resultado
if ($LASTEXITCODE -eq 0) {
    Write-Host "`n" -NoNewline
    Write-Host "=".PadRight(60, "=") -ForegroundColor Green
    Write-Host " ✅ TEST COMPLETADO EXITOSAMENTE" -ForegroundColor Green
    Write-Host "=".PadRight(60, "=") -ForegroundColor Green
    Write-Host ""
    
    # Ofrecer ver reporte
    $viewReport = Read-Host "¿Deseas ver el reporte HTML? (s/n)"
    if ($viewReport -eq "s" -or $viewReport -eq "S") {
        Write-Host "📊 Abriendo reporte HTML..." -ForegroundColor Cyan
        npx playwright show-report
    }
} else {
    Write-Host "`n" -NoNewline
    Write-Host "=".PadRight(60, "=") -ForegroundColor Red
    Write-Host " ❌ TEST FALLÓ" -ForegroundColor Red
    Write-Host "=".PadRight(60, "=") -ForegroundColor Red
    Write-Host ""
    Write-Host "💡 Tips para debugging:" -ForegroundColor Yellow
    Write-Host "   • Ver reporte: npx playwright show-report"
    Write-Host "   • Re-ejecutar en modo debug: .\run-test.ps1 (opción 4)"
    Write-Host "   • Verificar screenshots en: screenshots/"
    Write-Host "   • Revisar logs en consola arriba"
}

Write-Host ""
