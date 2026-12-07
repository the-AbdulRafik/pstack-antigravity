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

