import test from 'node:test';
import assert from 'node:assert/strict';
import {
  SITE_ORIGIN,
  buildCanonicalUrl,
  buildSectionPath,
  injectRouteSeoHtml,
  isKnownSpaRoute,
  resolvePressSlugFromPath,
  resolveSectionFromLocation,
  resolveSectionFromPath,
} from './routing';

test('clean path routing resolves sections without hashes and upgrades legacy hashes', () => {
  assert.equal(resolveSectionFromPath('/'), 'home');
  assert.equal(resolveSectionFromPath('/portfolio'), 'portfolio');
  assert.equal(resolveSectionFromPath('/portfolio/'), 'portfolio');
  assert.equal(resolveSectionFromPath('/mobile-photography'), 'mobile-photography');
  assert.equal(resolveSectionFromPath('/contact'), 'contact');
  assert.equal(resolveSectionFromPath('/not-a-real-page'), null);

  assert.equal(resolveSectionFromLocation({ pathname: '/filmography', hash: '' }), 'filmography');
  assert.equal(resolveSectionFromLocation({ pathname: '/', hash: '#resume' }), 'resume');
  assert.equal(buildSectionPath('home'), '/');
  assert.equal(buildSectionPath('clients'), '/clients');
});

test('isKnownSpaRoute identifies valid clean routes vs mistyped routes requiring 301 redirect', () => {
  assert.equal(isKnownSpaRoute('/'), true);
  assert.equal(isKnownSpaRoute('/portfolio'), true);
  assert.equal(isKnownSpaRoute('/lass-se'), true);
  assert.equal(isKnownSpaRoute('/access-denied-press'), true);
  assert.equal(isKnownSpaRoute('/il_lass_admin'), true);
  assert.equal(isKnownSpaRoute('/typo-route-xyz'), false);
  assert.equal(isKnownSpaRoute('/portfoli'), false);
  assert.equal(resolvePressSlugFromPath('/zina-press'), 'zina');
});

test('buildCanonicalUrl and injectRouteSeoHtml inject accurate route metadata for SSR', () => {
  assert.equal(buildCanonicalUrl('/portfolio'), `${SITE_ORIGIN}/portfolio`);
  assert.equal(buildCanonicalUrl('/unknown'), `${SITE_ORIGIN}/`);

  const baseHtml = `<!doctype html><html><head>
    <title>Ilyes Barbou - Portfolio</title>
    <meta name="description" content="Base desc" />
    <link rel="canonical" href="${SITE_ORIGIN}/" />
    <meta property="og:title" content="Base" />
    <meta property="og:description" content="Base desc" />
    <meta property="og:url" content="${SITE_ORIGIN}/" />
    <meta name="twitter:title" content="Base" />
    <meta name="twitter:description" content="Base desc" />
  </head><body><div id="root"></div></body></html>`;

  const injected = injectRouteSeoHtml(baseHtml, '/filmography');
  assert.match(injected, /<title>Filmography \| Ilyes Barbou<\/title>/);
  assert.match(injected, /<link rel="canonical" href="https:\/\/www\.ilyesbarbou\.com\/filmography" \/>/);
  assert.match(injected, /<meta property="og:url" content="https:\/\/www\.ilyesbarbou\.com\/filmography" \/>/);
  assert.match(injected, /<noscript><main><h1>Filmography/);
});
