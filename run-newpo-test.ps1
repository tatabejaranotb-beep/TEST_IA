#!/usr/bin/env pwsh
<#
.SYNOPSIS
    Script de ejecución rápida para Webflowers New PO Test

.DESCRIPTION
    Ejecuta el test de creación de Purchase Order en Webflowers ERP
    con configuración optimizada y generación de reportes.

.PARAMETER Environment
    Ambiente a ejecutar: alpha, beta o prod (default: beta)

.PARAMETER Headed
    Ejecutar con navegador visible (default: true)

.PARAMETER SlowMo
    Delay entre acciones en milisegundos (útil para demos) (default: 0)

.PARAMETER Debug
    Ejecutar en modo debug con Inspector de Playwright (default: false)

.EXAMPLE
    .\run-newpo-test.ps1
    Ejecuta el test en Alpha (predeterminado) con navegador visible

.EXAMPLE
    .\run-newpo-test.ps1 -Environment beta -SlowMo 500
    Ejecuta en Beta con delay de 500ms entre acciones

.EXAMPLE
    .\run-newpo-test.ps1 -Debug
    Ejecuta en modo debug (pausado) para inspeccionar selectores
#>

param(
    [Parameter(Mandatory=$false)]
    [ValidateSet('alpha', 'beta', 'prod')]
    [string]$Environment = 'alpha',  # 🎯 PREDETERMINADO

    [Parameter(Mandatory=$false)]
    [bool]$Headed = $true,

    [Parameter(Mandatory=$false)]
    [int]$SlowMo = 0,

    [Parameter(Mandatory=$false)]
    [switch]$Debug
)

# Configuración de colores
$Host.UI.RawUI.ForegroundColor = "White"

# Banner
Write-Host "`n═══════════════════════════════════════════════════════════" -ForegroundColor Cyan
Write-Host "   WEBFLOWERS ERP - NEW PO AUTOMATION TEST RUNNER         " -ForegroundColor Cyan
Write-Host "═══════════════════════════════════════════════════════════" -ForegroundColor Cyan

# Información del ambiente
Write-Host "`n📋 Configuración:" -ForegroundColor Yellow
Write-Host "   • Ambiente:    " -NoNewline; Write-Host $Environment.ToUpper() -ForegroundColor Green
Write-Host "   • Navegador:   " -NoNewline; 
if ($Headed) { Write-Host "VISIBLE (headed)" -ForegroundColor Green } 
else { Write-Host "HEADLESS" -ForegroundColor Gray }

if ($SlowMo -gt 0) {
    Write-Host "   • Slow Mode:   " -NoNewline; Write-Host "${SlowMo}ms delay" -ForegroundColor Magenta
}

if ($Debug) {
    Write-Host "   • Modo:        " -NoNewline; Write-Host "DEBUG (Inspector activo)" -ForegroundColor Magenta
}

Write-Host ""

# Validar que playwright esté instalado
if (-not (Get-Command npx -ErrorAction SilentlyContinue)) {
    Write-Host "❌ ERROR: Node.js/npm no está instalado" -ForegroundColor Red
    Write-Host "   Descarga desde: https://nodejs.org/" -ForegroundColor Yellow
    exit 1
}

# Validar que exista package.json
if (-not (Test-Path "package.json")) {
    Write-Host "❌ ERROR: Ejecuta este script desde la raíz del proyecto" -ForegroundColor Red
    exit 1
}

# Validar que playwright esté instalado
$playwrightInstalled = Test-Path "node_modules/@playwright/test"
if (-not $playwrightInstalled) {
    Write-Host "⚠️  Playwright no detectado. Instalando dependencias..." -ForegroundColor Yellow
    npm install
    Write-Host "✅ Dependencias instaladas`n" -ForegroundColor Green
}

# Configurar SlowMo si está definido
if ($SlowMo -gt 0) {
    $env:SLOW_MO = $SlowMo.ToString()
}

# Construir comando de ejecución
$testFile = "new-po-real.spec.ts"
$baseCmd = "npx playwright test $testFile --project=$Environment --workers=1"

if ($Headed) {
    $baseCmd += " --headed"
}

if ($Debug) {
    $baseCmd += " --debug"
}

# Agregar timeout extendido
$baseCmd += " --timeout=180000"

# Ejecutar test
Write-Host "🚀 Ejecutando test..." -ForegroundColor Cyan
Write-Host "   Comando: " -NoNewline; Write-Host $baseCmd -ForegroundColor Gray
Write-Host "`n═══════════════════════════════════════════════════════════`n" -ForegroundColor Cyan

# Medir tiempo total de ejecución
$startTime = Get-Date

# Ejecutar
Invoke-Expression $baseCmd
$exitCode = $LASTEXITCODE

$endTime = Get-Date
$duration = $endTime - $startTime

# Resultado
Write-Host "`n═══════════════════════════════════════════════════════════" -ForegroundColor Cyan

if ($exitCode -eq 0) {
    Write-Host "✅ TEST EXITOSO" -ForegroundColor Green
} else {
    Write-Host "❌ TEST FALLÓ" -ForegroundColor Red
}

Write-Host "   Duración total: " -NoNewline
Write-Host "$([math]::Round($duration.TotalSeconds, 2))s" -ForegroundColor $(if ($exitCode -eq 0) {"Green"} else {"Red"})
Write-Host "═══════════════════════════════════════════════════════════`n" -ForegroundColor Cyan

# Sugerencias post-ejecución
if ($exitCode -eq 0) {
    Write-Host "📊 Reporte HTML:" -ForegroundColor Yellow
    Write-Host "   npx playwright show-report`n" -ForegroundColor Gray
} else {
    Write-Host "🔍 Debugging:" -ForegroundColor Yellow
    Write-Host "   • Ver reporte:  npx playwright show-report" -ForegroundColor Gray
    
    # Buscar trace más reciente
    $latestTrace = Get-ChildItem -Path "test-results" -Recurse -Filter "trace.zip" -ErrorAction SilentlyContinue |
                   Sort-Object LastWriteTime -Descending |
                   Select-Object -First 1
    
    if ($latestTrace) {
        Write-Host "   • Ver trace:    npx playwright show-trace $($latestTrace.FullName)" -ForegroundColor Gray
    }
    
    Write-Host "   • Re-ejecutar:  .\run-newpo-test.ps1 -Debug`n" -ForegroundColor Gray
}

# Limpieza de variables de entorno
if ($SlowMo -gt 0) {
    Remove-Item Env:SLOW_MO -ErrorAction SilentlyContinue
}

exit $exitCode
