import assert from 'node:assert/strict';
import test from 'node:test';
import {
  blog,
  getPostDescription,
  getShareMetadata,
} from '../utils/metadata.ts';

const post = {
  title: '耐心下来',
  description: '在胶片摄影里重新学习耐心。',
  date: '2026-03-07T16:00:00.000Z',
  tags: ['摄影', '日常'],
  _raw: { flattenedPath: 'series/film' },
  url: '/posts/series/film',
  body: { raw: '正文' },
};

test('site defaults provide a large website card', () => {
  const { openGraph, twitter } = getShareMetadata();
  assert.equal(openGraph.type, 'website');
  assert.equal(openGraph.images[0].url, '/og');
  assert.equal(twitter.card, 'summary_large_image');
});

test('a post uses its nested path and publication metadata', () => {
  const { title, description, openGraph, twitter } = getShareMetadata(post);
  assert.equal(title, post.title);
  assert.equal(description, post.description);
  assert.equal(openGraph.type, 'article');
  assert.equal(openGraph.url, post.url);
  assert.equal(openGraph.publishedTime, post.date);
  assert.deepEqual(openGraph.tags, post.tags);
  assert.deepEqual(openGraph.images, [
    {
      url: '/og/series/film',
      alt: post.title,
      type: 'image/png',
      width: 1200,
      height: 630,
    },
  ]);
  assert.equal(twitter.card, 'summary_large_image');
});

test('local and external custom covers use the original image without guessed dimensions', () => {
  for (const ogImage of ['/postImg/film/1.jpg', 'https://example.com/a.webp']) {
    const { openGraph } = getShareMetadata({ ...post, ogImage });
    assert.deepEqual(openGraph.images, [
      { url: new URL(ogImage, blog.url).href, alt: post.title },
    ]);
  }
});

test('blank or invalid custom covers fall back to a generated image', () => {
  for (const ogImage of ['  ', 'https://', 'file:///tmp/cover.png']) {
    const { openGraph } = getShareMetadata({ ...post, ogImage });
    assert.equal(openGraph.images[0].url, '/og/series/film');
  }
});

test('a missing description uses the first prose paragraph without MDX markup', () => {
  const raw = [
    '> [上篇文章](/posts/first)',
    '<hr/>',
    '# 开头',
    '![照片](/1.jpg)',
    '```js\nconst code = true;\n```',
    '**第一段**的[链接](/link)。\n下一行。',
    '第二段。',
  ].join('\n\n');
  const { description } = getShareMetadata({
    ...post,
    description: ' ',
    body: { raw },
  });
  assert.equal(description, '第一段的链接。 下一行。');
});

test('excerpts are bounded and empty posts fall back to the site description', () => {
  const excerpt = (raw) => getPostDescription({ body: { raw } });
  assert.equal(excerpt('文'.repeat(121)), '文'.repeat(119) + '…');
  assert.equal(excerpt('![photo](/1.jpg)'), blog.description);
});

test('the cover avoids repeating a title without rewriting the original description', () => {
  const repeated = { ...post, description: post.title };
  assert.equal(getPostDescription(post, { forCover: true }), post.description);
  assert.equal(getPostDescription(repeated, { forCover: true }), post.body.raw);
  assert.equal(getShareMetadata(repeated).description, post.title);
});
