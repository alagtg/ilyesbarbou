import test from 'node:test';
import assert from 'node:assert/strict';
import {
  deriveVimeoExternalUrl,
  isVimeoOrigin,
  parseVimeoErrorMessage,
  suppressVimeoAutoListeners,
  type VimeoWindowFlags,
} from './vimeoSetup';

test('suppressVimeoAutoListeners marks Vimeo global listeners as already initialized', () => {
  const mockWin: VimeoWindowFlags = {};
  suppressVimeoAutoListeners(mockWin);
  assert.equal(mockWin.VimeoCheckedUrlTimeParam, true);
  assert.equal(mockWin.VimeoSeoMetadataAppended, true);
});

test('isVimeoOrigin only accepts authentic vimeo.com HTTPS/HTTP origins', () => {
  assert.equal(isVimeoOrigin('https://player.vimeo.com'), true);
  assert.equal(isVimeoOrigin('https://vimeo.com'), true);
  assert.equal(isVimeoOrigin('https://evil-vimeo.com'), false);
  assert.equal(isVimeoOrigin('not-a-url'), false);
  assert.equal(isVimeoOrigin(null), false);
});

test('parseVimeoErrorMessage extracts PrivacyError payloads cleanly and ignores non-errors', () => {
  const frPrivacyJson = JSON.stringify({
    event: 'error',
    data: {
      name: 'PrivacyError',
      message:
        'Pour lire votre vidéo ici, changez ses paramètres de confidentialité pour qu’elle puisse être intégrée sur : ais-dev-fyzhhbegtvpq6hktqaqhun-730142479017.europe-west2.run.app',
      method: 'ready',
    },
  });

  const parsed = parseVimeoErrorMessage(
    frPrivacyJson,
    'https://player.vimeo.com'
  );
  assert.ok(parsed);
  assert.equal(parsed.name, 'PrivacyError');
  assert.equal(parsed.isPrivacyError, true);
  assert.ok(parsed.message.includes('ais-dev-'));

  assert.equal(
    parseVimeoErrorMessage(frPrivacyJson, 'https://malicious.example'),
    null
  );
  assert.equal(
    parseVimeoErrorMessage(
      JSON.stringify({ event: 'ready' }),
      'https://player.vimeo.com'
    ),
    null
  );
  assert.equal(parseVimeoErrorMessage('not json', 'https://player.vimeo.com'), null);
});

test('deriveVimeoExternalUrl prefers explicit URL and builds share URL with optional hash', () => {
  assert.equal(
    deriveVimeoExternalUrl(
      'https://player.vimeo.com/video/1252260710?h=e132ee02e1&dnt=1',
      'https://vimeo.com/1252260710/e132ee02e1?share=copy'
    ),
    'https://vimeo.com/1252260710/e132ee02e1?share=copy'
  );
  assert.equal(
    deriveVimeoExternalUrl(
      'https://player.vimeo.com/video/1252260710?h=e132ee02e1&dnt=1'
    ),
    'https://vimeo.com/1252260710/e132ee02e1'
  );
  assert.equal(
    deriveVimeoExternalUrl('https://player.vimeo.com/video/1246854433?dnt=1'),
    'https://vimeo.com/1246854433'
  );
});
