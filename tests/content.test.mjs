import { test } from 'node:test';
import assert from 'node:assert/strict';
import { projects, skills } from '../components/altitude/content.ts';

test('all public repositories and four additional projects are represented once', () => {
  const repos = projects.flatMap(p => p.github ? [p.github.split('/').pop()] : []);
  assert.deepEqual(repos.sort(), [
    'AetherDraft-AI', 'DogCare-Facility-Monitoring-Platform', 'Emotion-Detection-Transfer-Learning',
    'Heart-Disease-Prediction-Model', 'Medical-Chat-Bot', 'Movie-reco', 'PORF', 'VanLucentX',
    'Wanderlust-AI-The-Cinematic-Travel-Platform', 'tri-modal-health-screening',
  ].sort());
  assert.ok(projects.some(p => p.slug === 'canine' && p.tools.includes('VideoMAE')));
  assert.equal(new Set(projects.map(p => p.title)).size, 14);
  assert.equal(projects.length, 14);
  assert.equal(projects.filter(p => p.deploy).length, 6);
});

test('skills point to real project entries with technical explanations', () => {
  for (const skill of skills) assert.ok(projects.some(p => p.slug && p.slug === skill.example));
  for (const p of projects) {
    assert.ok(p.description && p.approach && p.tools.length);
    assert.ok(p.slug && projects.filter(other => other.slug === p.slug).length === 1);
  }
});
