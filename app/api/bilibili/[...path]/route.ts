import { isBvid, parseBilibiliVideo } from '@/utils/bilibili';
import { unstable_cache } from 'next/cache';

// B 站有时用 HTTP 200 返回业务错误，只缓存解析成功的视频信息。
const getVideo = unstable_cache(
  async (bvid: string) => {
    const response = await fetch(
      `https://api.bilibili.com/x/web-interface/view?bvid=${bvid}`,
      { cache: 'no-store', signal: AbortSignal.timeout(5000) }
    );
    if (!response.ok) throw new Error(`Bilibili HTTP ${response.status}`);

    const video = parseBilibiliVideo(await response.json());
    if (!video) throw new Error('Bilibili video unavailable');
    return video;
  },
  ['bilibili-video'],
  { revalidate: 3600 }
);

async function getCover(cover: string) {
  const response = await fetch(cover, {
    redirect: 'error',
    signal: AbortSignal.timeout(5000),
  });
  const type = response.headers.get('content-type');
  if (!response.ok || !type || !/^image\/(jpeg|png|webp)$/i.test(type)) {
    throw new Error('Invalid Bilibili cover');
  }
  return new Response(response.body, {
    headers: { 'Content-Type': type, 'Cache-Control': 'public, max-age=3600' },
  });
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ path: string[] }> }
) {
  const { path } = await params;
  const [bvid, resource] = path;
  if (!isBvid(bvid)) return new Response(null, { status: 400 });
  if (path.length > 2 || (resource && resource !== 'cover')) {
    return new Response(null, { status: 404 });
  }

  try {
    const { cover, ...video } = await getVideo(bvid);
    // 只允许按 BV 号读取接口返回并校验过的封面，不接收外部图片 URL。
    if (resource === 'cover') {
      if (!cover) return new Response(null, { status: 404 });
      return await getCover(cover);
    }
    return Response.json(
      { ...video, cover: cover && `/api/bilibili/${bvid}/cover` },
      { headers: { 'Cache-Control': 'public, max-age=300' } }
    );
  } catch {
    return new Response(null, { status: 502 });
  }
}
