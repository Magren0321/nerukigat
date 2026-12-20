import { getCustomCover, getPostDescription } from '@/utils/metadata';
import {
  filterVisiblePosts,
  findVisiblePostByFlattenedPath,
} from '@/utils/post-visibility';
import { allPosts } from 'contentlayer2/generated';
import { renderCover } from '../cover';

export const dynamic = 'force-static';
export const dynamicParams = false;

export function generateStaticParams() {
  return [
    { slug: [] },
    ...filterVisiblePosts(allPosts)
      .filter((post) => !getCustomCover(post))
      .map((post) => ({ slug: post._raw.flattenedPath.split('/') })),
  ];
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug?: string[] }> }
) {
  const { slug } = await params;
  if (!slug?.length) return renderCover();

  const post = findVisiblePostByFlattenedPath(allPosts, slug.join('/'));
  if (!post) return new Response(null, { status: 404 });
  return renderCover(post.title, getPostDescription(post, { forCover: true }));
}
