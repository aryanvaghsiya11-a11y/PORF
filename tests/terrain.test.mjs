import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as terrain from '../components/altitude/terrain.ts';

test('camera stops at both ends and reverses through uneven chapters', () => {
  const sample = y => terrain.chapterAt?.(y, [0, 800, 2000, 2800], 800);
  assert.deepEqual([-2, 400, 800, 1200, 1600, 2000, 3000, 400].map(sample), [0, .5, 1, 1, 1.5, 2, 3, .5]);
});

test('terrain is stable across redraws and has distinct ridges', () => {
  const ridge = n => Array.from({length: 100}, (_, i) => terrain.elevation?.(i, 0, n));
  assert.ok(ridge(1).every(Number.isFinite));
  assert.deepEqual(ridge(1), ridge(1));
  assert.notDeepEqual(ridge(1), ridge(2));
});
