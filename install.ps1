<#
.SYNOPSIS
  ConsultBook One-Command Development Environment Installer (Windows PowerShell)
.DESCRIPTION
  Detects OS/architecture, verifies Node.js & npm (optionally installs Node.js LTS
  via winget ONLY with explicit user confirmation), installs backend/frontend project
  dependencies using existing lockfiles, prepares safe .env files without overwriting
  existing ones, and runs scripts/verify-setup.mjs.
#>

[CmdletBinding()]
param(
  [switch]$SkipEnvCopy,
  [switch]$SkipTests
)

$ErrorActionPreference = 'Stop'
$RootDir = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $RootDir

Write-Host '=================================================' -ForegroundColor Cyan
Write-Host ' ConsultBook - Windows One-Command Installer     ' -ForegroundColor Cyan
Write-Host '=================================================' -ForegroundColor Cyan

# 1. Detect OS and architecture
$OSDesc = [System.Runtime.InteropServices.RuntimeInformation]::OSDescription
$OSArch = [System.Runtime.InteropServices.RuntimeInformation]::OSArchitecture
Write-Host "[INFO] OS: $OSDesc"
Write-Host "[INFO] Architecture: $OSArch"
Write-Host "[INFO] PowerShell: $($PSVersionTable.PSVersion)"

# 2. Check Node.js (>= 18) and npm
function Get-NodeMajorVersion {
  try {
    $ver = (& node -v 2>$null)
    if ($LASTEXITCODE -ne 0 -or -not $ver) { return $null }
    if ($ver -match 'v(\d+)\.') { return [int]$Matches[1] }
  } catch { }
  return $null
}

$nodeMajor = Get-NodeMajorVersion
if ($null -eq $nodeMajor -or $nodeMajor -lt 18) {
  Write-Host '[WARN] Node.js 18+ LTS is required and was not found (or is outdated).' -ForegroundColor Yellow
  $winget = Get-Command winget -ErrorAction SilentlyContinue
  if ($winget) {
    $answer = Read-Host 'Install Node.js LTS using winget (requires admin/UAC approval)? [y/N]'
    if ($answer -match '^(y|yes)$') {
      Write-Host '[INFO] Running winget install OpenJS.NodeJS.LTS...'
      & winget install --id OpenJS.NodeJS.LTS -e --accept-source-agreements --accept-package-agreements
      Write-Host '[INFO] Close and reopen PowerShell if node is not yet in PATH, then re-run .\install.ps1.' -ForegroundColor Yellow
      exit 2
    } else {
      Write-Host '[STOP] Manual installation required: download Node.js LTS from https://nodejs.org/ and re-run .\install.ps1.' -ForegroundColor Red
      exit 1
    }
  } else {
    Write-Host '[STOP] winget is not available. Download Node.js LTS from https://nodejs.org/ and re-run .\install.ps1.' -ForegroundColor Red
    exit 1
  }
}

$nodeVersion = (& node -v).Trim()
$npmVersion = (& npm -v).Trim()
Write-Host "[PASS] Node.js $nodeVersion | npm v$npmVersion" -ForegroundColor Green

# 3. Helper to install npm project dependencies cleanly (never global)
function Install-NodeProject {
  param([string]$Name, [string]$Dir)
  $pkgPath = Join-Path $Dir 'package.json'
  if (-not (Test-Path $pkgPath)) {
    Write-Host "[WARN] $Name`: $pkgPath not found yet (pending member implementation). Skipping." -ForegroundColor Yellow
    return
  }
  $lockPath = Join-Path $Dir 'package-lock.json'
  Push-Location $Dir
  try {
    if (Test-Path $lockPath) {
      Write-Host "[INFO] Installing $Name dependencies with npm ci (using lockfile)..."
      & npm ci
    } else {
      Write-Host "[INFO] Installing $Name dependencies with npm install (no lockfile found yet)..."
      & npm install
    }
    if ($LASTEXITCODE -ne 0) {
      throw "$Name dependency installation failed (exit code $LASTEXITCODE)."
    }
    Write-Host "[PASS] $Name dependencies installed." -ForegroundColor Green
  } finally {
    Pop-Location
  }
}

Install-NodeProject -Name 'Backend' -Dir (Join-Path $RootDir 'backend')
Install-NodeProject -Name 'Frontend' -Dir (Join-Path $RootDir 'frontend')

# 4. Prepare safe .env files without overwriting existing ones
function Copy-EnvIfMissing {
  param([string]$Label, [string]$ExamplePath, [string]$TargetPath)
  if ($SkipEnvCopy) { return }
  if (-not (Test-Path $ExamplePath)) { return }
  if (Test-Path $TargetPath) {
    Write-Host "[SKIP] $Label already exists (preserved, not overwritten)." -ForegroundColor Cyan
  } else {
    Copy-Item -Path $ExamplePath -Destination $TargetPath
    Write-Host "[PASS] Created $Label from template. Replace placeholder values manually (do NOT commit .env)." -ForegroundColor Green
  }
}

Copy-EnvIfMissing -Label 'backend/.env' -ExamplePath (Join-Path $RootDir 'backend\.env.example') -TargetPath (Join-Path $RootDir 'backend\.env')
Copy-EnvIfMissing -Label 'frontend/.env' -ExamplePath (Join-Path $RootDir 'frontend\.env.example') -TargetPath (Join-Path $RootDir 'frontend\.env')

# 5. MongoDB Atlas notice (cloud DB strategy — no global mongod install forced)
Write-Host '[INFO] Database strategy: MongoDB Atlas (cloud free tier M0). Configure MONGODB_URI inside backend/.env manually.' -ForegroundColor Cyan

# 6. Run backend foundation tests if available
if (-not $SkipTests -and (Test-Path (Join-Path $RootDir 'backend\node_modules'))) {
  Write-Host '[INFO] Running backend foundation tests (npm test)...'
  Push-Location (Join-Path $RootDir 'backend')
  try {
    & npm test
    if ($LASTEXITCODE -ne 0) {
      Write-Host '[FAIL] Backend foundation tests failed.' -ForegroundColor Red
      exit 1
    }
  } finally {
    Pop-Location
  }
}

# 7. Run cross-platform setup verification report
$verifyScript = Join-Path $RootDir 'scripts\verify-setup.mjs'
if (Test-Path $verifyScript) {
  & node $verifyScript
  exit $LASTEXITCODE
} else {
  Write-Host '[WARN] scripts/verify-setup.mjs not found. Skipping detailed report.' -ForegroundColor Yellow
  exit 2
}
