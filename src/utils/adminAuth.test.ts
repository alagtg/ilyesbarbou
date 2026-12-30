import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ADMIN_LOCKOUT_DURATION_MS,
  ADMIN_MAX_FAILED_ATTEMPTS,
  constantTimeHexEqual,
  createAdminAttemptLimiter,
  hashAdminSecret,
  resetAdminAttempts,
  verifyHashedCode,
  verifySecretAdminCodeAsync,
} from './adminAuth';

test('hashAdminSecret produces deterministic salted SHA-256 hex digests', async () => {
  const h1 = await hashAdminSecret('sample-code-123', 'salt-alpha');
  const h2 = await hashAdminSecret(' sample-code-123 ', 'salt-alpha');
  const h3 = await hashAdminSecret('sample-code-123', 'salt-beta');
  assert.equal(h1.length, 64);
  assert.equal(h1, h2);
  assert.notEqual(h1, h3);
});

test('constantTimeHexEqual compares equal-length and mismatched strings accurately', () => {
  assert.equal(constantTimeHexEqual('abcdef', 'abcdef'), true);
  assert.equal(constantTimeHexEqual('abcdef', 'abcdeg'), false);
  assert.equal(constantTimeHexEqual('abc', 'abcd'), false);
});

test('verifyHashedCode accepts matching synthetic code and rejects wrong inputs', async () => {
  const salt = 'test-salt-hex';
  const digest = await hashAdminSecret('98765432', salt);
  assert.equal(await verifyHashedCode('98765432', salt, digest), true);
  assert.equal(await verifyHashedCode(' 98765432 ', salt, digest), true);
  assert.equal(await verifyHashedCode('98765433', salt, digest), false);
  assert.equal(await verifyHashedCode('', salt, digest), false);
});

test('createAdminAttemptLimiter locks out after max failures and expires after cooldown', () => {
  const limiter = createAdminAttemptLimiter({
    maxAttempts: ADMIN_MAX_FAILED_ATTEMPTS,
    lockoutMs: ADMIN_LOCKOUT_DURATION_MS,
  });

  const baseNow = 1_000_000;
  for (let i = 1; i < ADMIN_MAX_FAILED_ATTEMPTS; i += 1) {
    const res = limiter.recordFailure(baseNow + i);
    assert.equal(res.valid, false);
    assert.equal(res.lockedOut, false);
    assert.equal(res.remainingAttempts, ADMIN_MAX_FAILED_ATTEMPTS - i);
  }

  const finalFail = limiter.recordFailure(baseNow + 10);
  assert.equal(finalFail.lockedOut, true);
  assert.equal(finalFail.remainingAttempts, 0);
  assert.equal(finalFail.retryAfterMs, ADMIN_LOCKOUT_DURATION_MS);

  assert.ok(limiter.getLockoutRemainingMs(baseNow + 10 + 5_000) > 0);
  assert.equal(limiter.getLockoutRemainingMs(baseNow + 10 + ADMIN_LOCKOUT_DURATION_MS + 1), 0);
});

test('verifySecretAdminCodeAsync rejects wrong codes and triggers temporary lockout', async () => {
  resetAdminAttempts();
  const baseNow = 2_000_000;

  for (let i = 0; i < ADMIN_MAX_FAILED_ATTEMPTS - 1; i += 1) {
    const attempt = await verifySecretAdminCodeAsync('00000000', baseNow + i);
    assert.equal(attempt.valid, false);
    assert.equal(attempt.lockedOut, false);
  }

  const locked = await verifySecretAdminCodeAsync('00000000', baseNow + 10);
  assert.equal(locked.valid, false);
  assert.equal(locked.lockedOut, true);
  assert.ok(locked.retryAfterMs > 0);

  resetAdminAttempts();
});
