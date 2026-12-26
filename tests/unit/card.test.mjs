import test from 'node:test';
import assert from 'node:assert/strict';
import { SHADES } from '../../src/shared/card.ts';

const light = (v) => ((v /= 255) <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);

test('card: white text is readable on every background, also over a white picture', () => {
  for (const [name, shade] of Object.entries(SHADES)) {
    const black = 255 * (1 - shade), behind = black + (255 - black) * 0.07; // the card is 7% lighter at its top edge
    const contrast = 1.05 / (light(behind) + 0.05);
    assert.ok(contrast >= 4.5, `${name}: ${contrast.toFixed(1)}`);
  }
});
test('card: every background is still see-through, and each one darker than the last', () => {
  assert.ok(SHADES.light < SHADES.medium && SHADES.medium < SHADES.dark && SHADES.dark < 1);
});
