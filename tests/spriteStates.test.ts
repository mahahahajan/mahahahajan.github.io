import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  LAB_OPTIONS,
  resolveSpriteState,
  formatNycClock,
  getSpriteDef,
  isValidSelection,
} from '../src/data/spriteStates.ts';

describe('resolveSpriteState', () => {
  it('follows weekday NYC schedule (EST)', () => {
    assert.equal(resolveSpriteState(new Date('2026-12-28T11:59:00Z')), 'sleep'); // Mon 06:59 EST
    assert.equal(resolveSpriteState(new Date('2026-12-28T12:00:00Z')), 'coffee'); // Mon 07:00 EST
    assert.equal(resolveSpriteState(new Date('2026-12-28T13:59:00Z')), 'coffee'); // Mon 08:59 EST
    assert.equal(resolveSpriteState(new Date('2026-12-28T14:00:00Z')), 'work'); // Mon 09:00 EST
    assert.equal(resolveSpriteState(new Date('2026-12-28T21:59:00Z')), 'work'); // Mon 16:59 EST
    assert.equal(resolveSpriteState(new Date('2026-12-28T22:00:00Z')), 'workout'); // Mon 17:00 EST
    assert.equal(resolveSpriteState(new Date('2026-12-28T23:59:00Z')), 'workout'); // Mon 18:59 EST
    assert.equal(resolveSpriteState(new Date('2026-12-29T00:00:00Z')), 'reading'); // Mon 19:00 EST
    assert.equal(resolveSpriteState(new Date('2026-12-29T03:59:00Z')), 'reading'); // Mon 22:59 EST
    assert.equal(resolveSpriteState(new Date('2026-12-29T04:00:00Z')), 'sleep'); // Mon 23:00 EST
  });

  it('follows weekend NYC schedule (EST)', () => {
    assert.equal(resolveSpriteState(new Date('2026-12-26T04:00:00Z')), 'sleep'); // Fri 23:00 EST
    assert.equal(resolveSpriteState(new Date('2026-12-26T12:00:00Z')), 'sleep'); // Sat 07:00 EST
    assert.equal(resolveSpriteState(new Date('2026-12-26T13:00:00Z')), 'coffee'); // Sat 08:00 EST
    assert.equal(resolveSpriteState(new Date('2026-12-26T14:59:00Z')), 'coffee'); // Sat 09:59 EST
    assert.equal(resolveSpriteState(new Date('2026-12-26T15:00:00Z')), 'game'); // Sat 10:00 EST
    assert.equal(resolveSpriteState(new Date('2026-12-27T15:00:00Z')), 'game'); // Sun 10:00 EST
    assert.equal(resolveSpriteState(new Date('2026-12-27T21:59:00Z')), 'game'); // Sun 16:59 EST
    assert.equal(resolveSpriteState(new Date('2026-12-27T22:00:00Z')), 'workout'); // Sun 17:00 EST
    assert.equal(resolveSpriteState(new Date('2026-12-28T00:00:00Z')), 'reading'); // Sun 19:00 EST
    assert.equal(resolveSpriteState(new Date('2026-12-28T04:00:00Z')), 'sleep'); // Sun 23:00 EST
  });

  it('handles midnight cleanly', () => {
    const midnight = new Date('2026-12-28T05:00:00Z'); // Mon 00:00 EST
    assert.equal(resolveSpriteState(midnight), 'sleep');
    assert.equal(formatNycClock(midnight), 'NYC · 12:00 AM EST');
  });

  it('handles DST summer EDT', () => {
    const summer = new Date('2026-07-15T21:05:00Z'); // Wed 17:05 EDT
    assert.equal(resolveSpriteState(summer), 'workout');
    assert.equal(formatNycClock(summer), 'NYC · 5:05 PM EDT');
  });
});

describe('formatNycClock', () => {
  it('formats winter EST timestamps', () => {
    assert.equal(formatNycClock(new Date('2026-12-27T23:04:00Z')), 'NYC · 6:04 PM EST');
  });
});

describe('selection validation and placeholders', () => {
  it('validates allowed selections only', () => {
    assert.equal(isValidSelection('auto'), true);
    assert.equal(isValidSelection('coffee'), true);
    assert.equal(isValidSelection('workout'), true);
    assert.equal(isValidSelection('sleep'), true);
    assert.equal(isValidSelection('night-desk'), false);
    assert.equal(isValidSelection('bogus'), false);
    assert.equal(isValidSelection(''), false);
    assert.equal(isValidSelection(null), false);
    assert.equal(isValidSelection(undefined), false);
  });

  it('wires locked-base animations for work, coffee, workout, reading, and Secretlab night desk', () => {
    const coffee = getSpriteDef('coffee');
    assert.ok(coffee.timeline && coffee.timeline.length >= 4);
    assert.equal(coffee.timeline[1].src, '/img/sprite/coffee-yawn.png');
    assert.equal(coffee.timeline[3].src, '/img/sprite/coffee-sip.png');

    const work = getSpriteDef('work');
    assert.equal(work.src, '/img/sprite/work.png');
    assert.equal(work.sheet, undefined);
    assert.equal(work.overlays?.blink, '/img/sprite/work-overlay-blink.png');
    assert.equal(work.overlays?.action, '/img/sprite/work-overlay-type.png');

    const workout = getSpriteDef('workout');
    assert.ok(workout.timeline && workout.timeline.length >= 4);
    assert.ok(workout.timeline.some((s) => s.src === '/img/sprite/workout-down.png'));
    assert.ok(workout.timeline.some((s) => s.src === '/img/sprite/workout-up.png'));

    const reading = getSpriteDef('reading');
    assert.ok(reading.timeline && reading.timeline.length >= 3);
    assert.ok(reading.timeline.some((s) => s.src === '/img/sprite/reading-mid.png'));
    assert.ok(reading.timeline.some((s) => s.src === '/img/sprite/reading-flip.png'));

    const sleep = getSpriteDef('sleep');
    assert.equal(sleep.src, '/img/sprite/night-desk.png');
    assert.equal(sleep.timeline, undefined);
    assert.equal(sleep.motion, 'sleep');

    const game = getSpriteDef('game');
    assert.equal(game.src, '/img/sprite/steamdeck.png');
    assert.equal(game.overlays?.blink, '/img/sprite/steamdeck-overlay-blink.png');
    assert.equal(game.overlays?.action, '/img/sprite/steamdeck-overlay-play.png');
    assert.equal(game.timeline, undefined);
  });

  it('includes auto and all 6 final states in LAB_OPTIONS', () => {
    const values = LAB_OPTIONS.map((o) => o.value);
    assert.deepEqual(values, [
      'auto',
      'coffee',
      'work',
      'workout',
      'reading',
      'game',
      'sleep',
    ]);
  });
});
