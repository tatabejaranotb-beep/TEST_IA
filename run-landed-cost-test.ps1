# Script para ejecutar test de New PO con Landed Cost
# Uso: .\run-landed-cost-test.ps1 [ambiente]
# Ejemplo: .\run-landed-cost-test.ps1 alpha  (PREDETERMINADO)

param(
    [Parameter(Position=0)]
    [ValidateSet('alpha', 'beta', 'prod')]
    [string]$Ambiente = 'alpha',  # 🎯 PREDETERMINADO
    
    [Parameter()]
    [switch]$UI,
    
    [Parameter()]
    [switch]$Debug,
    
    [Parameter()]
    [switch]$Headed,
    
    [Parameter()]
    [switch]$Report
)

# Colores para output
$ESC = [char]27
$ColorReset = "$ESC[0m"
$ColorCyan = "$ESC[36m"
$ColorGreen = "$ESC[32m"
$ColorYellow = "$ESC[33m"
$ColorRed = "$ESC[31m"
$ColorMagenta = "$ESC[35m"

# Banner
Write-Host ""
Write-Host "${ColorCyan}╔═══════════════════════════════════════════════════════════╗${ColorReset}"
Write-Host "${ColorCyan}║                                                           ║${ColorReset}"
Write-Host "${ColorCyan}║          WEBFLOWERS - NEW PO WITH LANDED COST             ║${ColorReset}"
Write-Host "${ColorCyan}║                  Test Automation Script                   ║${ColorReset}"
Write-Host "${ColorCyan}║                                                           ║${ColorReset}"
Write-Host "${ColorCyan}╚═══════════════════════════════════════════════════════════╝${ColorReset}"
Write-Host ""

# Mostrar configuración
Write-Host "${ColorGreen}[CONFIG]${ColorReset} Ambiente: ${ColorYellow}$Ambiente${ColorReset}"
Write-Host "${ColorGreen}[CONFIG]${ColorReset} Test: ${ColorYellow}new-po-with-landed-cost.spec.ts${ColorReset}"

if ($UI) {
    Write-Host "${ColorGreen}[CONFIG]${ColorReset} Modo: ${ColorMagenta}UI (interactivo)${ColorReset}"
}
elseif ($Debug) {
    Write-Host "${ColorGreen}[CONFIG]${ColorReset} Modo: ${ColorMagenta}Debug (paso a paso)${ColorReset}"
}
elseif ($Headed) {
    Write-Host "${ColorGreen}[CONFIG]${ColorReset} Modo: ${ColorMagenta}Headed (con navegador visible)${ColorReset}"
}
else {
    Write-Host "${ColorGreen}[CONFIG]${ColorReset} Modo: ${ColorMagenta}Headless (sin navegador)${ColorReset}"
}

Write-Host ""
Write-Host "${ColorCyan}─────────────────────────────────────────────────────────────${ColorReset}"
Write-Host ""

# Construir comando
$cmd = "npx playwright test tests/new-po-with-landed-cost.spec.ts --project=$Ambiente"

if ($UI) {
    $cmd += " --ui"
}

if ($Debug) {
    $cmd += " --debug"
}

if ($Headed) {
    $cmd += " --headed"
}

# Ejecutar test
Write-Host "${ColorGreen}[EXEC]${ColorReset} Ejecutando: ${ColorYellow}$cmd${ColorReset}"
Write-Host ""

try {
    Invoke-Expression $cmd
    $exitCode = $LASTEXITCODE
    
    Write-Host ""
    Write-Host "${ColorCyan}─────────────────────────────────────────────────────────────${ColorReset}"
    Write-Host ""
    
    if ($exitCode -eq 0) {
        Write-Host "${ColorGreen}[SUCCESS]${ColorReset} Test completado exitosamente ✅" -ForegroundColor Green
    }
    else {
        Write-Host "${ColorRed}[FAILED]${ColorReset} Test falló con código $exitCode ❌" -ForegroundColor Red
    }
    
    # Abrir reporte si se solicita o si hay fallo
    if ($Report -or $exitCode -ne 0) {
        Write-Host ""
        Write-Host "${ColorMagenta}[REPORT]${ColorReset} Abriendo reporte HTML..."
        Start-Sleep -Seconds 2
        npx playwright show-report
    }
    
    Write-Host ""
    Write-Host "${ColorCyan}╔═══════════════════════════════════════════════════════════╗${ColorReset}"
    Write-Host "${ColorCyan}║                    EJECUCIÓN FINALIZADA                   ║${ColorReset}"
    Write-Host "${ColorCyan}╚═══════════════════════════════════════════════════════════╝${ColorReset}"
    Write-Host ""
    
    exit $exitCode
}
catch {
    Write-Host ""
    Write-Host "${ColorRed}[ERROR]${ColorReset} Error durante la ejecución:" -ForegroundColor Red
    Write-Host $_.Exception.Message -ForegroundColor Red
    Write-Host ""
    exit 1
}
