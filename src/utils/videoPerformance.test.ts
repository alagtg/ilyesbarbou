import test from 'node:test';
import assert from 'node:assert/strict';
import {
  classifyNetworkConnection,
  extractExternalVideoWarmupOrigins,
  getReelSlideMountStrategy,
  optimizeExternalVideoUrl,
  resolveVideoAspectLayout,
  resolveVideoLoadPhase,
} from './videoPerformance';

test('classifyNetworkConnection detects slow, medium, and fast connections accurately', () => {
  assert.deepEqual(
    classifyNetworkConnection(undefined),
    {
      tier: 'fast',
      isSlowConnection: false,
      saveData: false,
      effectiveType: '4g',
      downlink: null,
      maxVimeoQuality: 'auto',
    }
  );

  const saveDataProfile = classifyNetworkConnection({ effectiveType: '4g', saveData: true, downlink: 10 });
  assert.equal(saveDataProfile.tier, 'slow');
  assert.equal(saveDataProfile.isSlowConnection, true);
  assert.equal(saveDataProfile.maxVimeoQuality, '360p');

  const twoGProfile = classifyNetworkConnection({ effectiveType: '2g', saveData: false, downlink: 0.4 });
  assert.equal(twoGProfile.tier, 'slow');
  assert.equal(twoGProfile.maxVimeoQuality, '360p');

  const threeGProfile = classifyNetworkConnection({ effectiveType: '3g', saveData: false, downlink: 1.4 });
  assert.equal(threeGProfile.tier, 'slow');
  assert.equal(threeGProfile.maxVimeoQuality, '540p');

  const lowDownlinkProfile = classifyNetworkConnection({ effectiveType: '4g', saveData: false, downlink: 1.8 });
  assert.equal(lowDownlinkProfile.tier, 'slow');
  assert.equal(lowDownlinkProfile.maxVimeoQuality, '540p');

  const mediumProfile = classifyNetworkConnection({ effectiveType: '4g', saveData: false, downlink: 3.5 });
  assert.equal(mediumProfile.tier, 'medium');
  assert.equal(mediumProfile.isSlowConnection, false);
  assert.equal(mediumProfile.maxVimeoQuality, '720p');
});

test('getReelSlideMountStrategy avoids concurrent iframe contention on initial load and slow links', () => {
  // While active reel is still loading, only the active slide mounts
  assert.equal(getReelSlideMountStrategy(0, 0, false, 'fast', 22), 'active');
  assert.equal(getReelSlideMountStrategy(1, 0, false, 'fast', 22), 'unmounted');
  assert.equal(getReelSlideMountStrategy(2, 0, false, 'fast', 22), 'unmounted');

  // Once active reel is ready on fast/medium networks, only active + 1 next reel mount
  assert.equal(getReelSlideMountStrategy(0, 0, true, 'fast', 22), 'active');
  assert.equal(getReelSlideMountStrategy(1, 0, true, 'fast', 22), 'preload');
  assert.equal(getReelSlideMountStrategy(2, 0, true, 'fast', 22), 'unmounted');
  assert.equal(getReelSlideMountStrategy(21, 0, true, 'fast', 22), 'unmounted');

  // Wraps preload cleanly on the last reel
  assert.equal(getReelSlideMountStrategy(0, 21, true, 'medium', 22), 'preload');

  // On slow networks, strictly mount 1 iframe at a time even when active is loaded
  assert.equal(getReelSlideMountStrategy(0, 0, true, 'slow', 22), 'active');
  assert.equal(getReelSlideMountStrategy(1, 0, true, 'slow', 22), 'unmounted');
  assert.equal(getReelSlideMountStrategy(21, 0, true, 'slow', 22), 'unmounted');
});

test('optimizeExternalVideoUrl rewrites YouTube to nocookie, caps Vimeo quality on slow links, and preserves hashes', () => {
  const ytOptimized = optimizeExternalVideoUrl(
    'https://www.youtube.com/embed/EXvynJxgZQ8?si=V35uqCQWXGd9C17n',
    { autoplay: true }
  );
  const ytParsed = new URL(ytOptimized);
  assert.equal(ytParsed.hostname, 'www.youtube-nocookie.com');
  assert.equal(ytParsed.searchParams.get('si'), null);
  assert.equal(ytParsed.searchParams.get('rel'), '0');
  assert.equal(ytParsed.searchParams.get('modestbranding'), '1');
  assert.equal(ytParsed.searchParams.get('playsinline'), '1');
  assert.equal(ytParsed.searchParams.get('autoplay'), '1');

  const slowProfile = classifyNetworkConnection({ effectiveType: '3g', downlink: 1.2 });
  const vimeoSlow = optimizeExternalVideoUrl(
    'https://player.vimeo.com/video/1252260710?h=e132ee02e1&controls=0&loop=0&title=0&byline=0&portrait=0&badge=0&autopause=1&playsinline=1&dnt=1',
    { profile: slowProfile }
  );
  const vimeoSlowParsed = new URL(vimeoSlow);
  assert.equal(vimeoSlowParsed.searchParams.get('h'), 'e132ee02e1');
  assert.equal(vimeoSlowParsed.searchParams.get('maxquality'), '540p');
  assert.equal(vimeoSlowParsed.searchParams.get('quality'), 'auto');
  assert.equal(vimeoSlowParsed.searchParams.get('dnt'), '1');

  const ultraSlowProfile = classifyNetworkConnection({ saveData: true });
  const vimeoUltraSlow = optimizeExternalVideoUrl(
    'https://player.vimeo.com/video/960471944?h=1635d1fa29',
    { profile: ultraSlowProfile, autoplay: true }
  );
  const vimeoUltraParsed = new URL(vimeoUltraSlow);
  assert.equal(vimeoUltraParsed.searchParams.get('h'), '1635d1fa29');
  assert.equal(vimeoUltraParsed.searchParams.get('maxquality'), '360p');
  assert.equal(vimeoUltraParsed.searchParams.get('autoplay'), '1');

  const fbUrl = 'https://www.facebook.com/plugins/video.php?height=314&href=https%3A%2F%2Fwww.facebook.com%2FJCC.TN%2Fvideos%2F459171105782572%2F';
  assert.equal(optimizeExternalVideoUrl(fbUrl), fbUrl);
});

test('extractExternalVideoWarmupOrigins and resolveVideoLoadPhase return expected metadata', () => {
  assert.deepEqual(
    extractExternalVideoWarmupOrigins('https://player.vimeo.com/video/1252260710?h=e132ee02e1'),
    ['https://player.vimeo.com', 'https://i.vimeocdn.com', 'https://f.vimeocdn.com']
  );
  assert.deepEqual(
    extractExternalVideoWarmupOrigins('https://www.youtube.com/embed/pNBuihm7Gtc?start=10'),
    ['https://www.youtube-nocookie.com', 'https://i.ytimg.com']
  );
  assert.deepEqual(extractExternalVideoWarmupOrigins(''), []);

  assert.equal(resolveVideoLoadPhase(false, 800, false), 'loading');
  assert.equal(resolveVideoLoadPhase(false, 2800, false), 'slow');
  assert.equal(resolveVideoLoadPhase(false, 100, true), 'slow');
  assert.equal(resolveVideoLoadPhase(true, 4000, true), 'ready');
});

test('resolveVideoAspectLayout configures 16:9 default and 9:16 portrait video modal layout', () => {
  const defaultLayout = resolveVideoAspectLayout();
  assert.equal(defaultLayout.aspectRatio, '16:9');
  assert.equal(defaultLayout.playerAspectClass, 'aspect-video');
  assert.ok(defaultLayout.modalGridClass.includes('lg:grid-cols-[1.35fr_1fr]'));

  const wideLayout = resolveVideoAspectLayout('16:9');
  assert.deepEqual(wideLayout, defaultLayout);

  const portraitLayout = resolveVideoAspectLayout('9:16');
  assert.equal(portraitLayout.aspectRatio, '9:16');
  assert.equal(portraitLayout.playerAspectClass, 'aspect-[9/16]');
  assert.ok(portraitLayout.modalGridClass.includes('minmax(280px,360px)'));
  assert.ok(portraitLayout.modalMediaWrapperClass.includes('9/16'));
});
