#!/usr/bin/env node
import { readdirSync, readFileSync } from 'node:fs';
import { resolve, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert';

const __dirname = fileURLToPath(new URL('.', import.meta.url));
const rootDir = resolve(__dirname, '..');

const VALID_ANTIGRAVITY_MODELS = new Set([
  'inherit',
  'flash',
  'flash_lite',
  'pro',
  'Gemini Helium (Low)',
  'Gemini Helium (Medium)',
  'Gemini Helium (High)',
  'Gemini Helium (XHigh)',
  'Gemini Hydrogen (Low)',
  'Gemini Hydrogen (Medium)',
  'Gemini Hydrogen (High)',
  'Gemini Hydrogen (XHigh)',
]);

console.log('Running test: model-matrix...');

// 1. Validate models.json
const modelsPath = join(rootDir, '.agents', 'plugins', 'pstack', 'models.json');
const modelsConfig = JSON.parse(readFileSync(modelsPath, 'utf8'));

for (const model of modelsConfig.available) {
  assert(VALID_ANTIGRAVITY_MODELS.has(model), `Invalid available model in models.json: ${model}`);
}

for (const role of modelsConfig.roles) {
  if (role.model !== 'panel') {
    assert(
      VALID_ANTIGRAVITY_MODELS.has(role.model),
      `Invalid role model for ${role.role} in models.json: ${role.model}`
    );
  }
}

// 2. Validate subagent manifests
const subagentsDir = join(rootDir, '.agents', 'subagents');
const subagentFiles = readdirSync(subagentsDir).filter(f => f.endsWith('.json'));

for (const file of subagentFiles) {
  const manifest = JSON.parse(readFileSync(join(subagentsDir, file), 'utf8'));
  assert(
    VALID_ANTIGRAVITY_MODELS.has(manifest.model),
    `Invalid model in subagent ${file}: ${manifest.model}`
  );
}

console.log('✔ PASS: model-matrix (all models match Antigravity Helium/Hydrogen runtime slugs)');
