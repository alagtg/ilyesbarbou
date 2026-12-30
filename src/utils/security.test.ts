import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  sanitizeMediaUrl,
  sanitizeSafeUrl,
  stripUnsafeMarkup,
} from './security';

describe('security URL & markup sanitizers', () => {
  it('allows safe http, https, mailto, tel, and relative links', () => {
    assert.equal(sanitizeSafeUrl('https://example.com/path?a=1'), 'https://example.com/path?a=1');
    assert.equal(sanitizeSafeUrl('http://example.com'), 'http://example.com/');
    assert.equal(sanitizeSafeUrl('mailto:hello@example.com'), 'mailto:hello@example.com');
    assert.equal(sanitizeSafeUrl('tel:+21629799413'), 'tel:+21629799413');
    assert.equal(sanitizeSafeUrl('/assets/doc.pdf'), '/assets/doc.pdf');
    assert.equal(sanitizeSafeUrl('#portfolio'), '#portfolio');
  });

  it('blocks javascript, vbscript, data, protocol-relative, and malformed links', () => {
    assert.equal(sanitizeSafeUrl('javascript:alert(1)'), null);
    assert.equal(sanitizeSafeUrl('  JaVaScRiPt:alert(1)  '), null);
    assert.equal(sanitizeSafeUrl('java\u0000script:alert(1)'), null);
    assert.equal(sanitizeSafeUrl('vbscript:msgbox(1)'), null);
    assert.equal(sanitizeSafeUrl('data:text/html,<script>alert(1)</script>'), null);
    assert.equal(sanitizeSafeUrl('//evil.example/payload'), null);
    assert.equal(sanitizeSafeUrl('ftp://example.com/file'), null);
    assert.equal(sanitizeSafeUrl(''), null);
    assert.equal(sanitizeSafeUrl(null), null);
  });

  it('validates media URLs and restricts data URIs to raster base64 when opted in', () => {
    assert.equal(sanitizeMediaUrl('/assets/aistudio/photo.webp'), '/assets/aistudio/photo.webp');
    assert.equal(sanitizeMediaUrl('https://cdn.example.com/a.webp'), 'https://cdn.example.com/a.webp');
    assert.equal(sanitizeMediaUrl('javascript:alert(1)'), null);
    assert.equal(sanitizeMediaUrl('data:image/svg+xml;base64,PHN2Zz4='), null);
    assert.equal(
      sanitizeMediaUrl('data:image/svg+xml;base64,PHN2Zz4=', { allowDataImage: true }),
      null
    );
    assert.equal(
      sanitizeMediaUrl('data:image/webp;base64,UklGRh4AAABXRUJQVlA4', { allowDataImage: false }),
      null
    );
    assert.equal(
      sanitizeMediaUrl('data:image/webp;base64,UklGRh4AAABXRUJQVlA4', { allowDataImage: true }),
      'data:image/webp;base64,UklGRh4AAABXRUJQVlA4'
    );
  });

  it('strips script/style tags, inline event handlers, and control characters', () => {
    assert.equal(
      stripUnsafeMarkup('Hello <script>alert(1)</script>World'),
      'Hello World'
    );
    assert.equal(
      stripUnsafeMarkup('<style>body{display:none}</style>Clean'),
      'Clean'
    );
    assert.equal(stripUnsafeMarkup('img onerror=alert(1)'), 'img alert(1)');
    assert.equal(stripUnsafeMarkup('Safe\u0000text'), 'Safetext');
  });
});
