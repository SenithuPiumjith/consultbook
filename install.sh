#!/usr/bin/env bash
# ConsultBook One-Command Development Environment Installer (macOS / Linux)
# Note: Written on Windows; macOS/Linux execution must be verified on those platforms.

set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$ROOT_DIR"

SKIP_ENV_COPY=0
SKIP_TESTS=0

for arg in "$@"; do
  case "$arg" in
    --skip-env-copy) SKIP_ENV_COPY=1 ;;
    --skip-tests) SKIP_TESTS=1 ;;
  esac
done

echo "================================================="
echo " ConsultBook - macOS/Linux One-Command Installer "
echo "================================================="

# 1. Detect OS and architecture
OS_NAME="$(uname -s)"
OS_ARCH="$(uname -m)"
echo "[INFO] OS: $OS_NAME"
echo "[INFO] Architecture: $OS_ARCH"

case "$OS_NAME" in
  Darwin|Linux) ;;
  *)
    echo "[STOP] Unsupported OS ($OS_NAME). Use install.ps1 on Windows or install Node.js 18+ LTS manually."
    exit 1
    ;;
esac

# 2. Check Node.js (>=18) and npm
node_major() {
  if ! command -v node >/dev/null 2>&1; then
    echo ""
    return
  fi
  node -v | sed -E 's/^v([0-9]+).*/\1/'
}

MAJOR="$(node_major)"
if [ -z "$MAJOR" ] || [ "$MAJOR" -lt 18 ]; then
  echo "[WARN] Node.js 18+ LTS is required and was not found (or is outdated)."
  if [ "$OS_NAME" = "Darwin" ] && command -v brew >/dev/null 2>&1; then
    read -r -p "Install Node.js LTS via Homebrew? [y/N] " reply
    if [[ "$reply" =~ ^[Yy]([Ee][Ss])?$ ]]; then
      brew install node
    else
      echo "[STOP] Install Node.js 18+ LTS from https://nodejs.org/ and re-run ./install.sh."
      exit 1
    fi
  elif [ "$OS_NAME" = "Linux" ] && command -v apt-get >/dev/null 2>&1; then
    echo "[INFO] Debian/Ubuntu detected. Privileged install requires sudo approval."
    read -r -p "Run 'sudo apt-get update && sudo apt-get install -y nodejs npm'? [y/N] " reply
    if [[ "$reply" =~ ^[Yy]([Ee][Ss])?$ ]]; then
      sudo apt-get update && sudo apt-get install -y nodejs npm
    else
      echo "[STOP] Install Node.js 18+ LTS from https://nodejs.org/ (or nvm) and re-run ./install.sh."
      exit 1
    fi
  else
    echo "[STOP] Supported package manager not found. Install Node.js 18+ LTS from https://nodejs.org/ and re-run ./install.sh."
    exit 1
  fi
fi

echo "[PASS] Node.js $(node -v) | npm v$(npm -v)"

# 3. Install project dependencies using lockfiles (never global)
install_node_project() {
  local name="$1"
  local dir="$2"
  if [ ! -f "$dir/package.json" ]; then
    echo "[WARN] $name: $dir/package.json not found yet (pending member implementation). Skipping."
    return
  fi
  (
    cd "$dir"
    if [ -f "package-lock.json" ]; then
      echo "[INFO] Installing $name dependencies with npm ci (using lockfile)..."
      npm ci
    else
      echo "[INFO] Installing $name dependencies with npm install (no lockfile found yet)..."
      npm install
    fi
  )
  echo "[PASS] $name dependencies installed."
}

install_node_project "Backend" "$ROOT_DIR/backend"
install_node_project "Frontend" "$ROOT_DIR/frontend"

# 4. Prepare safe .env files without overwriting existing ones
copy_env_if_missing() {
  local label="$1"
  local example="$2"
  local target="$3"
  if [ "$SKIP_ENV_COPY" -eq 1 ]; then return; fi
  if [ ! -f "$example" ]; then return; fi
  if [ -f "$target" ]; then
    echo "[SKIP] $label already exists (preserved, not overwritten)."
  else
    cp "$example" "$target"
    echo "[PASS] Created $label from template. Replace placeholder values manually (do NOT commit .env)."
  fi
}

copy_env_if_missing "backend/.env" "$ROOT_DIR/backend/.env.example" "$ROOT_DIR/backend/.env"
copy_env_if_missing "frontend/.env" "$ROOT_DIR/frontend/.env.example" "$ROOT_DIR/frontend/.env"

# 5. MongoDB Atlas notice
echo "[INFO] Database strategy: MongoDB Atlas (cloud free tier M0). Configure MONGODB_URI inside backend/.env manually."

# 6. Run backend foundation tests if installed
if [ "$SKIP_TESTS" -eq 0 ] && [ -d "$ROOT_DIR/backend/node_modules" ]; then
  echo "[INFO] Running backend foundation tests (npm test)..."
  (cd "$ROOT_DIR/backend" && npm test)
fi

# 7. Run cross-platform verification script
if [ -f "$ROOT_DIR/scripts/verify-setup.mjs" ]; then
  node "$ROOT_DIR/scripts/verify-setup.mjs"
  exit $?
else
  echo "[WARN] scripts/verify-setup.mjs not found."
  exit 2
fi
