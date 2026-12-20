import type { Post } from 'contentlayer2/generated';
import type { Metadata } from 'next';

export const blog = {
  url: 'https://magren.cc',
  title: "Magren's Blog",
  description: '不为繁华易匠心',
};

export const coverSize = { width: 1200, height: 630 };

export function getCustomCover(post: Post) {
  const value = post.ogImage?.trim();
  if (!value || !URL.canParse(value, blog.url)) return;
  const url = new URL(value, blog.url);
  if (url.protocol === 'https:' || url.protocol === 'http:') return url.href;
}

export function getPostDescription(post: Post, { forCover = false } = {}) {
  const description = post.description?.trim();
  if (description && (!forCover || description !== post.title.trim())) {
    return description;
  }

  // Skip introductory headings, cross-post quotes and media in MDX.
  const paragraph = post.body.raw
    .replace(/```[\s\S]*?```/g, '')
    .replace(/^(?:#{1,6}\s|>|import |export ).*$/gm, '')
    .replace(/!\[[^\]]*\]\([^)]*\)|<[^>]+>/g, '')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/[*`~]/g, '')
    .trim()
    .split(/\r?\n\s*\r?\n/, 1)[0]
    .replace(/\s+/g, ' ');
  const chars = Array.from(paragraph);
  if (chars.length > 120) return chars.slice(0, 119).join('') + '…';
  return paragraph || blog.description;
}

export function getShareMetadata(post?: Post): Metadata {
  const title = post?.title ?? blog.title;
  const description = post ? getPostDescription(post) : blog.description;
  const custom = post && getCustomCover(post);
  const image = custom
    ? { url: custom, alt: title }
    : {
        url: post ? `/og/${post._raw.flattenedPath}` : '/og',
        alt: title,
        type: 'image/png',
        ...coverSize,
      };

  return {
    title,
    description,
    openGraph: {
      siteName: blog.title,
      locale: 'zh_CN',
      url: post?.url ?? './',
      images: [image],
      ...(post
        ? { type: 'article', publishedTime: post.date, tags: post.tags }
        : { type: 'website' }),
    },
    // Next.js uses the resolved page title, description and OG images for Twitter.
    twitter: { card: 'summary_large_image' },
  };
}
