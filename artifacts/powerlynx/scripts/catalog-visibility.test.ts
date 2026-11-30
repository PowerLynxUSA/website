import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';
import { allProducts, products, categories } from '../src/data/products';

// The camera and motors were temporarily archived and are public again.
// To archive a product later, set `hidden: true` on it and drop its sitemap entry.
test('Every catalog product, including the camera and motors, is public', () => {
  const restored = ['thermal-imaging-camera', 'condenser-fan-motor-single-speed', 'condenser-fan-motor-multi-hp'];
  assert.equal(allProducts.length, 20);
  assert.equal(products.length, 20);
  for (const slug of restored) assert.ok(products.some(p => p.slug === slug));
  assert.ok(categories.includes('Motors'));
  assert.ok(categories.includes('Thermal Camera'));
  const sitemap = readFileSync(new URL('../public/sitemap.xml', import.meta.url), 'utf8');
  for (const slug of restored) assert.ok(sitemap.includes(`/products/${slug}`));
});
