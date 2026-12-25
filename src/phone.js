import { toLatinDigits } from './digits.js';

/**
 * Turns an Afghan mobile number, however it was typed, into +937XXXXXXXX.
 * Returns null when it is not an Afghan mobile number.
 */
export function normalizeAfghanMobile(input) {
  const text = toLatinDigits(input ?? '').replace(/[\s\-().]/g, '');
  const match = /^(?:\+93|0093|93|0)?(7\d{8})$/.exec(text);
  return match ? `+93${match[1]}` : null;
}

export const isAfghanMobile = (input) => normalizeAfghanMobile(input) !== null;
