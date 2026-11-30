import assert from 'node:assert/strict';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import test from 'node:test';
import {
  OFFER_NAME,
  contactPriceSentence,
  currentPrice,
  formatPrice,
  priceCardDetail,
  priceLabel,
} from './offer.ts';

const scarcity = /founding|november|first 10|deadline|\$1,500|\b1500\b|spots left|limited/i;

test('the assessment is a plain $500 with no deadline or scarcity', () => {
  assert.equal(currentPrice(), 500);
  assert.equal(formatPrice(currentPrice()), '$500');
  assert.equal(priceLabel(), OFFER_NAME);
  assert.equal(priceLabel(), 'AI Tools Assessment');
  assert.doesNotMatch(priceLabel(), scarcity);
  assert.equal(priceCardDetail(), 'Paid upfront. One time. No subscription.');
  assert.doesNotMatch(priceCardDetail(), scarcity);
  assert.equal(contactPriceSentence(), '$500, paid before the interview.');
  assert.doesNotMatch(contactPriceSentence(), scarcity);
});

function walk(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    if (name === 'node_modules' || name === '.next') return [];
    const p = join(dir, name);
    if (statSync(p).isDirectory()) return walk(p);
    if (/\.(tsx|ts)$/.test(name) && !name.endsWith('.test.ts')) return [p];
    return [];
  });
}

test('live source has no leftover old-offer phrases', () => {
  const banned = [
    /you don['’]t pay/i,
    /money back/i,
    /7 hrs/i,
    /7 hours back/i,
    /5 to 10/i,
    /5–10/,
    /5-10 hours/i,
    /set up live/i,
    /before we hang/i,
    /30-day/i,
    /30 days/i,
    /Book a call/,
    /Request a call/,
    /\$1,500/,
    /\b1500\b/,
    /Time-Back/,
    /REGULAR_PRICE/,
    /no charge/i,
    /on the spot/i,
    /Founding price/,
    /founding price/,
    /first 10/,
    /November 30/,
    /spots left/i,
    /through November/,
  ];

  const roots = [join(import.meta.dirname, '..', 'app'), join(import.meta.dirname, '..', 'lib')];
  const hits: string[] = [];
  for (const root of roots) {
    for (const file of walk(root)) {
      const text = readFileSync(file, 'utf8');
      for (const pattern of banned) {
        if (pattern.test(text)) hits.push(`${file}: ${pattern}`);
      }
    }
  }
  assert.deepEqual(hits, []);
});
