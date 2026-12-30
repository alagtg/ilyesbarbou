import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import fs from 'node:fs';
import path from 'node:path';

/**
 * Security Rules Structural & Dirty-Dozen Guard Verification
 * Verifies that firestore.rules strictly enforces all Eight Pillars and blueprint constraints.
 */
describe('Firestore Security Rules — Dirty Dozen & Blueprint Conformance', () => {
  const rulesPath = path.resolve(process.cwd(), 'firestore.rules');
  const rulesExists = fs.existsSync(rulesPath);
  const rulesSource = rulesExists ? fs.readFileSync(rulesPath, 'utf8') : '';

  it('uses rules_version = 2 and global default-deny safety net first', () => {
    assert.ok(rulesExists, 'firestore.rules must exist');
    assert.match(rulesSource, /rules_version\s*=\s*'2'/);
    assert.match(rulesSource, /match \/\{document=\*\*\}\s*\{\s*allow read, write:\s*if false;\s*\}/);
  });

  it('enforces email_verified == true and exact bootstrapped admin email without blanket reads/writes', () => {
    assert.doesNotMatch(rulesSource, /allow\s+read:\s*if\s*true/i);
    assert.doesNotMatch(rulesSource, /allow\s+write:\s*if\s*true/i);
    assert.match(rulesSource, /request\.auth\.token\.email_verified\s*==\s*true/);
    assert.match(rulesSource, /request\.auth\.token\.email\s*==\s*'ilyesbarbou@gmail\.com'/);
  });

  it('enforces Query Enforcer on list and strict schema/timestamp/identity validation on writes', () => {
    assert.match(rulesSource, /allow list:\s*if\s*resource\.data\.isPublished\s*==\s*true\s*\|\|\s*isAdmin\(\)/);
    assert.match(rulesSource, /isValidId\(entryId\)/);
    assert.match(rulesSource, /isValidCmsEntry\(incoming\(\)\)/);
    assert.match(rulesSource, /(data|incoming\(\))\.updatedBy\s*==\s*request\.auth\.uid/);
    assert.match(rulesSource, /incoming\(\)\.updatedAt\s*==\s*request\.time/);
    assert.match(rulesSource, /incoming\(\)\.diff\(existing\(\)\)\.affectedKeys\(\)\.hasOnly\(/);
    assert.match(rulesSource, /data\.keys\(\)\.hasAll\(/);
    assert.match(rulesSource, /data\.keys\(\)\.hasOnly\(/);
  });

  it('prevents self-assigned admin escalation on admins collection', () => {
    assert.match(rulesSource, /match \/admins\/\{adminId\}/);
    assert.match(rulesSource, /allow create, update, delete:\s*if\s*false;/);
  });
});
