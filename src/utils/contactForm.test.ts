import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeContactFormProgress,
  validateContactField,
  validateContactForm,
} from './contactForm';

test('validateContactField gives actionable corrective error messages in EN and FR', () => {
  const shortNameFr = validateContactField('name', 'A', 'fr');
  assert.equal(shortNameFr.valid, false);
  assert.match(shortNameFr.error ?? '', /2 caractères/);

  const missingAtEn = validateContactField('email', 'john.doe.com', 'en');
  assert.equal(missingAtEn.valid, false);
  assert.match(missingAtEn.error ?? '', /"@"/);

  const missingTldFr = validateContactField('email', 'john@domain', 'fr');
  assert.equal(missingTldFr.valid, false);
  assert.match(missingTldFr.error ?? '', /extension/);

  const spacesEmail = validateContactField('email', 'john @domain.com', 'en');
  assert.equal(spacesEmail.valid, false);
  assert.match(spacesEmail.error ?? '', /space/i);

  const shortMsgEn = validateContactField('message', 'Hi', 'en');
  assert.equal(shortMsgEn.valid, false);
  assert.match(shortMsgEn.error ?? '', /3 more character/);

  const emptySubject = validateContactField('subject', '', 'fr');
  assert.equal(emptySubject.valid, true);

  const tinySubject = validateContactField('subject', 'Hi', 'fr');
  assert.equal(tinySubject.valid, false);
  assert.match(tinySubject.error ?? '', /optionnel/);
});

test('validateContactForm allows blank optional subject when required fields are valid', () => {
  const result = validateContactForm(
    {
      name: 'Amine',
      email: 'amine@studio.tn',
      subject: '',
      message: 'We need an editor for a short documentary.',
    },
    'en'
  );
  assert.equal(result.valid, true);
  assert.equal(result.errors.name, undefined);
  assert.equal(result.errors.email, undefined);
  assert.equal(result.errors.message, undefined);
});

test('computeContactFormProgress progresses smoothly from 0% to 100%', () => {
  const empty = computeContactFormProgress({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  assert.equal(empty.percent, 0);
  assert.equal(empty.completedRequired, 0);
  assert.equal(empty.isReadyToSubmit, false);

  const partial = computeContactFormProgress({
    name: 'Sami',
    email: 'sami@',
    subject: 'Film',
    message: 'Hi',
  });
  assert.equal(partial.completedRequired, 1);
  assert.equal(partial.subjectProvided, true);
  assert.ok(partial.percent > 30 && partial.percent < 100);
  assert.equal(partial.isReadyToSubmit, false);

  const ready = computeContactFormProgress({
    name: 'Sami',
    email: 'sami@studio.tn',
    subject: '',
    message: 'Interested in collaborating on a commercial cut.',
  });
  assert.equal(ready.percent, 100);
  assert.equal(ready.completedRequired, 3);
  assert.equal(ready.isReadyToSubmit, true);
});
