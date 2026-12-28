#!/usr/bin/env node
/**
 * Cross-platform ConsultBook setup verification script.
 * Does NOT expose secret values, overwrite files, or run Git commands.
 *
 * Exit codes:
 *   0 = Installation successful
 *   2 = Installation partially successful (manual steps remaining)
 *   1 = Installation failed (blocking prerequisite or dependency error)
 */

import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { execSync } from 'node:child_process';

const rootDir = process.cwd();
const checks = [];

function record(name, status, detail) {
  checks.push({ name, status, detail });
}

function parseVersion(raw) {
  const match = String(raw || '').match(/v?(\d+)\.(\d+)\.(\d+)/);
  return match ? match.slice(1).map(Number) : null;
}

function isAtLeast(ver, minMajor) {
  return Array.isArray(ver) && ver[0] >= minMajor;
}

function hasEnvPlaceholder(content, key) {
  const re = new RegExp(`^${key}=(.*)$`, 'm');
  const match = content.match(re);
  if (!match) return { present: false, isPlaceholder: true };
  const val = match[1].trim();
  if (!val) return { present: true, isPlaceholder: true };
  const isPlaceholder =
    val.includes('<username>') ||
    val.includes('<password>') ||
    val.includes('<cluster-host>') ||
    val.includes('<generate-') ||
    val.includes('<long-random') ||
    val.includes('<choose-');
  return { present: true, isPlaceholder };
}

// 1. OS & Architecture
record('Operating System', 'PASS', `${os.platform()} ${os.release()} (${os.arch()})`);

// 2. Node.js & npm
const nodeVer = parseVersion(process.version);
if (isAtLeast(nodeVer, 18)) {
  record('Node.js (>=18)', 'PASS', process.version);
} else {
  record('Node.js (>=18)', 'FAIL', `Found ${process.version}; Node.js 18+ LTS is required.`);
}

try {
  const npmRaw = execSync('npm -v', { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
  record('npm', 'PASS', `v${npmRaw}`);
} catch {
  record('npm', 'FAIL', 'npm command not found in PATH.');
}

// 3. Backend manifest, lockfile & node_modules
const backendDir = path.join(rootDir, 'backend');
const backendPkg = path.join(backendDir, 'package.json');
const backendModules = path.join(backendDir, 'node_modules');
const backendLock = path.join(backendDir, 'package-lock.json');

if (fs.existsSync(backendPkg) && fs.existsSync(backendModules)) {
  const lockNote = fs.existsSync(backendLock) ? 'package-lock.json present' : 'no lockfile yet';
  record('Backend Dependencies', 'PASS', `backend/node_modules installed (${lockNote})`);
} else if (fs.existsSync(backendPkg)) {
  record('Backend Dependencies', 'FAIL', 'backend/package.json exists but backend/node_modules is missing.');
} else {
  record('Backend Dependencies', 'FAIL', 'backend/package.json is missing.');
}

// 4. Frontend manifest & node_modules (pending Member 03 on Day 01)
const frontendDir = path.join(rootDir, 'frontend');
const frontendPkg = path.join(frontendDir, 'package.json');
const frontendModules = path.join(frontendDir, 'node_modules');

if (fs.existsSync(frontendPkg)) {
  if (fs.existsSync(frontendModules)) {
    const lockNote = fs.existsSync(path.join(frontendDir, 'package-lock.json'))
      ? 'package-lock.json present'
      : 'no lockfile yet';
    record('Frontend Dependencies', 'PASS', `frontend/node_modules installed (${lockNote})`);
  } else {
    record('Frontend Dependencies', 'FAIL', 'frontend/package.json exists but frontend/node_modules is missing.');
  }
} else {
  record(
    'Frontend Dependencies',
    'WARN',
    'Pending Member 03: frontend/package.json does not exist yet (scaffold scheduled Day 01).'
  );
}

// 5. Backend .env & MongoDB Atlas configuration (never print secret values)
const backendEnvPath = path.join(backendDir, '.env');
if (fs.existsSync(backendEnvPath)) {
  const content = fs.readFileSync(backendEnvPath, 'utf8');
  const mongo = hasEnvPlaceholder(content, 'MONGODB_URI');
  const jwt = hasEnvPlaceholder(content, 'JWT_SECRET');

  if (!mongo.present || mongo.isPlaceholder) {
    record(
      'MongoDB Atlas (MONGODB_URI)',
      'WARN',
      'backend/.env exists, but MONGODB_URI is empty or still uses placeholder values. Configure your Atlas URI manually.'
    );
  } else {
    record('MongoDB Atlas (MONGODB_URI)', 'PASS', 'Configured in backend/.env (value hidden).');
  }

  if (!jwt.present || jwt.isPlaceholder) {
    record(
      'JWT_SECRET',
      'WARN',
      'backend/.env exists, but JWT_SECRET is empty or still uses placeholder values. Generate a random secret.'
    );
  } else {
    record('JWT_SECRET', 'PASS', 'Configured in backend/.env (value hidden).');
  }
} else {
  record(
    'Backend Environment (.env)',
    'WARN',
    'backend/.env not found. Run the installer or copy backend/.env.example to backend/.env.'
  );
}

// 6. Frontend .env
const frontendEnvPath = path.join(frontendDir, '.env');
if (fs.existsSync(frontendEnvPath)) {
  record('Frontend Environment (.env)', 'PASS', 'frontend/.env present.');
} else if (fs.existsSync(path.join(frontendDir, '.env.example'))) {
  record(
    'Frontend Environment (.env)',
    'WARN',
    'frontend/.env not found. Copy frontend/.env.example to frontend/.env.'
  );
}

// 7. Member 02 User model presence
const userModelPath = path.join(backendDir, 'models', 'User.js');
if (fs.existsSync(userModelPath)) {
  record('User Model (Member 02)', 'PASS', 'backend/models/User.js found.');
} else {
  record(
    'User Model (Member 02)',
    'WARN',
    'Pending Member 02: backend/models/User.js not found yet (auth routes return 503 until integrated).'
  );
}

// Print report
console.log('\n=== ConsultBook Setup Verification Report ===');
let hasFail = false;
let hasWarn = false;

for (const c of checks) {
  if (c.status === 'FAIL') hasFail = true;
  if (c.status === 'WARN') hasWarn = true;
  const tag = c.status.padEnd(4, ' ');
  console.log(`[${tag}] ${c.name}: ${c.detail}`);
}

console.log('---------------------------------------------');
if (hasFail) {
  console.log('STATUS: INSTALLATION FAILED — resolve the [FAIL] items above and re-run.');
  process.exit(1);
} else if (hasWarn) {
  console.log('STATUS: INSTALLATION PARTIALLY SUCCESSFUL — automated checks passed; complete the [WARN] manual/pending items.');
  console.log('NOTE: Installing dependencies does not guarantee the full application works until Atlas, models, and frontend are integrated.');
  process.exit(2);
} else {
  console.log('STATUS: INSTALLATION SUCCESSFUL — all automated setup checks passed.');
  console.log('NOTE: Verify MongoDB connectivity and run tests before claiming full application readiness.');
  process.exit(0);
}
