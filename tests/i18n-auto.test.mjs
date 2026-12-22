import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import {
  detectSystemLanguage,
  normalizeLanguage,
  normalizeLanguagePreference,
  t
} from '../sidecars/gemini_chan/i18n.mjs';
import { readUnifiedConfig, setUnifiedConfig } from '../scripts/runtime-paths.mjs';

test('detectSystemLanguage selects ru for Russian locales and en for Europe/rest of world', () => {
  assert.equal(detectSystemLanguage(['ru']), 'ru');
  assert.equal(detectSystemLanguage(['ru-RU']), 'ru');
  assert.equal(detectSystemLanguage(['ru_RU.UTF-8']), 'ru');
  assert.equal(detectSystemLanguage(['RU-BY']), 'ru');
  assert.equal(detectSystemLanguage(['en-US']), 'en');
  assert.equal(detectSystemLanguage(['de-DE']), 'en');
  assert.equal(detectSystemLanguage(['fr-FR']), 'en');
  assert.equal(detectSystemLanguage(['ja-JP']), 'en');
  assert.equal(detectSystemLanguage(['C', 'POSIX', 'ru_RU.UTF-8']), 'ru');
  assert.equal(detectSystemLanguage(['C', 'en_GB.UTF-8']), 'en');
});

test('normalizeLanguagePreference preserves auto/en/ru and defaults to auto', () => {
  assert.equal(normalizeLanguagePreference('auto'), 'auto');
  assert.equal(normalizeLanguagePreference('en'), 'en');
  assert.equal(normalizeLanguagePreference('ru'), 'ru');
  assert.equal(normalizeLanguagePreference(undefined), 'auto');
  assert.equal(normalizeLanguagePreference('de'), 'auto');
});

test('normalizeLanguage resolves explicit codes, locale tags, and auto fallback', () => {
  assert.equal(normalizeLanguage('en', ['ru-RU']), 'en');
  assert.equal(normalizeLanguage('ru', ['en-US']), 'ru');
  assert.equal(normalizeLanguage('auto', ['ru-RU']), 'ru');
  assert.equal(normalizeLanguage('auto', ['en-GB']), 'en');
  assert.equal(normalizeLanguage(undefined, ['ru_RU']), 'ru');
  assert.equal(normalizeLanguage('ru-RU'), 'ru');
  assert.equal(normalizeLanguage('de-DE'), 'en');
});

test('Auto (System) translation exists in both English and Russian', () => {
  assert.equal(t('en', 'Auto (System)'), 'Auto (System)');
  assert.equal(t('ru', 'Auto (System)'), 'Авто (Система)');
});

test('unified config defaults language to auto and persists explicit en/ru/auto choices', () => {
  const dir = mkdtempSync(join(tmpdir(), 'femmesoule-i18n-'));
  const configPath = join(dir, 'unified-config.json');
  try {
    assert.equal(readUnifiedConfig(configPath).language, 'auto');
    assert.ok(setUnifiedConfig({ language: 'ru' }, configPath));
    assert.equal(readUnifiedConfig(configPath).language, 'ru');
    assert.ok(setUnifiedConfig({ language: 'en' }, configPath));
    assert.equal(readUnifiedConfig(configPath).language, 'en');
    assert.ok(setUnifiedConfig({ language: 'auto' }, configPath));
    assert.equal(readUnifiedConfig(configPath).language, 'auto');
    assert.equal(setUnifiedConfig({ language: 'fr' }, configPath), false);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
