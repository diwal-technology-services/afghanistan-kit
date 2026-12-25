import { test } from 'node:test';
import assert from 'node:assert/strict';
import { provinces, toAfghanDate, months, normalizeAfghanMobile, toFarsiDigits, toLatinDigits } from '../src/index.js';

test('34 provinces, each with three names and a unique id', () => {
  assert.equal(provinces.length, 34);
  assert.equal(new Set(provinces.map((p) => p.id)).size, 34);
  for (const p of provinces) assert.ok(p.fa && p.ps && p.en);
});

test('Afghan dates', () => {
  assert.equal(toAfghanDate(new Date(2026, 2, 21)).text, '1 حمل 1405');
  assert.equal(toAfghanDate(new Date(2026, 2, 20)).month, 12);
  assert.equal(toAfghanDate(new Date(2026, 10, 25), 'en').text, '4 Qaws 1405');
  for (const names of Object.values(months)) assert.equal(names.length, 12);
});

test('phone numbers', () => {
  for (const input of ['0701234567', '+93 70 123 4567', '0093701234567', '۰۷۰۱۲۳۴۵۶۷', '701234567']) {
    assert.equal(normalizeAfghanMobile(input), '+93701234567', input);
  }
  for (const input of ['', null, '0201234567', '070123456', '+98 912 123 4567']) {
    assert.equal(normalizeAfghanMobile(input), null, String(input));
  }
});

test('digits', () => {
  assert.equal(toFarsiDigits(1405), '۱۴۰۵');
  assert.equal(toLatinDigits('۱۴۰۵ ٤'), '1405 4');
});
