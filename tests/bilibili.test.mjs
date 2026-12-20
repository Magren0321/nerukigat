import assert from 'node:assert/strict';
import test from 'node:test';
import { isBvid, parseBilibiliVideo } from '../utils/bilibili.ts';

const data = {
  title: '流行100年，胶片还会陪我们多久？',
  pic: 'http://i1.hdslb.com/bfs/archive/film.jpg',
  owner: { name: '影视飓风' },
  duration: 623,
  dimension: { width: 1920, height: 1080, rotate: 0 },
};

test('isBvid accepts a bare BV ID and rejects malformed input', () => {
  assert.equal(isBvid('BV1LFQDYqEKn'), true);
  for (const id of ['BV1LFQDYqEK', 'BV1LFQDYqEK!', 'BV1LFQDYqEKn?p=2']) {
    assert.equal(isBvid(id), false);
  }
});

test('parseBilibiliVideo maps video metadata and upgrades the cover to HTTPS', () => {
  assert.deepEqual(parseBilibiliVideo({ code: 0, data }), {
    title: data.title,
    cover: 'https://i1.hdslb.com/bfs/archive/film.jpg',
    author: data.owner.name,
    duration: 623,
    portrait: false,
  });
});

test('parseBilibiliVideo returns null on API errors or incomplete responses', () => {
  assert.equal(parseBilibiliVideo({ code: -404, data }), null);
  assert.equal(parseBilibiliVideo({ code: 0, data: { pic: data.pic } }), null);
  assert.equal(parseBilibiliVideo(null), null);
});

test('parseBilibiliVideo drops untrusted covers but keeps the video', () => {
  for (const pic of [
    'https://i0.hdslb.com.example.org/bfs/archive/film.jpg',
    'https://i2.hdslb.com/bfs/other/film.jpg',
  ]) {
    const video = parseBilibiliVideo({ code: 0, data: { ...data, pic } });
    assert.equal(video.title, data.title);
    assert.equal(video.cover, undefined);
  }
});

test('parseBilibiliVideo accounts for rotation when detecting portrait video', () => {
  const dimension = { ...data.dimension, rotate: 1 };
  const video = parseBilibiliVideo({ code: 0, data: { ...data, dimension } });
  assert.equal(video.portrait, true);
});
