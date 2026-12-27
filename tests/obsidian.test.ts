import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

// Load obsidian-policy-v21.json directly to verify model integrity
const policyPath = path.resolve(process.cwd(), 'public/models/obsidian-policy-v21.json');
const policy = JSON.parse(fs.readFileSync(policyPath, 'utf8'));

test('obsidian-policy-v21.json has exact [10, 16, 8] architecture and 312 parameters', () => {
  assert.deepEqual(policy.architecture, [10, 16, 8]);
  assert.equal(policy.parameter_count, 312);
  assert.equal(policy.features.length, 10);
  assert.equal(policy.actions.length, 8);
  const [W, b, O, d] = policy.weights;
  assert.equal(W.length, 10);
  assert.equal(W[0].length, 16);
  assert.equal(b.length, 16);
  assert.equal(O.length, 16);
  assert.equal(O[0].length, 8);
  assert.equal(d.length, 8);
});

test('neural forward pass respects feasibility masks and sums to 1', () => {
  const [W, b, O, d] = policy.weights as [number[][], number[], number[][], number[]];
  const features = [0.1, 0.2, 0.0, 0.0, 0.2, 0.1, 0.8, 0.5, 0.7, 0.1];
  const mask = [true, false, false, false, false, true, false, false];

  const hidden = b.map((bj, j) =>
    Math.tanh(bj + features.reduce((sum, xi, i) => sum + xi * W[i][j], 0))
  );
  const logits = d.map((dk, k) =>
    mask[k] ? dk + hidden.reduce((sum, hj, j) => sum + hj * O[j][k], 0) : -1e9
  );
  const maxLogit = Math.max(...logits);
  const exp = logits.map((z, k) => (mask[k] ? Math.exp(z - maxLogit) : 0));
  const total = exp.reduce((a, c) => a + c, 0);
  const probs = exp.map((e) => e / total);

  assert.ok(Math.abs(probs.reduce((a, c) => a + c, 0) - 1) < 1e-6);
  assert.equal(probs[1], 0);
  assert.equal(probs[2], 0);
  assert.equal(probs[3], 0);
  assert.ok(probs[0] > 0 && probs[5] > 0);
});
