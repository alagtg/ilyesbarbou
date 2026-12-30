import test from 'node:test';
import assert from 'node:assert/strict';
import {
  HOME_ENTRY_STORAGE_KEY,
  persistHomeEntryChosen,
  resolveAfterEntryChoice,
  shouldShowHomeEntryOnMount,
} from './homeEntry';

test('shouldShowHomeEntryOnMount shows gateway until persisted in sessionStorage', () => {
  assert.equal(HOME_ENTRY_STORAGE_KEY, 'portfolio-home-entry-chosen');
  assert.equal(shouldShowHomeEntryOnMount(undefined), true);
  assert.equal(shouldShowHomeEntryOnMount({ getItem: () => null }), true);
  assert.equal(shouldShowHomeEntryOnMount({ getItem: () => '1' }), false);
  assert.equal(
    shouldShowHomeEntryOnMount({
      getItem: () => {
        throw new Error('blocked');
      },
    }),
    true
  );
});

test('persistHomeEntryChosen stores flag and tolerates blocked storage', () => {
  const store = new Map<string, string>();
  persistHomeEntryChosen({
    setItem: (k, v) => {
      store.set(k, v);
    },
  });
  assert.equal(store.get(HOME_ENTRY_STORAGE_KEY), '1');
  assert.equal(
    shouldShowHomeEntryOnMount({ getItem: (k) => store.get(k) ?? null }),
    false
  );

  assert.doesNotThrow(() =>
    persistHomeEntryChosen({
      setItem: () => {
        throw new Error('quota');
      },
    })
  );
});

test('resolveAfterEntryChoice opens tutorial only after choosing Home when not yet dismissed', () => {
  assert.deepEqual(resolveAfterEntryChoice('home', true), {
    closeEntry: true,
    openTutorial: true,
    navigateTo: null,
  });
  assert.deepEqual(resolveAfterEntryChoice('home', false), {
    closeEntry: true,
    openTutorial: false,
    navigateTo: null,
  });
  assert.deepEqual(resolveAfterEntryChoice('portfolio', true), {
    closeEntry: true,
    openTutorial: false,
    navigateTo: 'portfolio',
  });
});
