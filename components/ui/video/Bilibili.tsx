'use client';

import type { BilibiliVideo } from '@/utils/bilibili';
import clsx from 'clsx';
import { useEffect, useState } from 'react';

type BilibiliProps = {
  bvid: string;
  title?: string;
  portrait?: boolean;
};

export function Bilibili({ bvid, title, portrait }: BilibiliProps) {
  const [video, setVideo] = useState<BilibiliVideo | null>();
  const id = encodeURIComponent(bvid);
  const watchUrl = `https://www.bilibili.com/video/${id}/`;

  useEffect(() => {
    const controller = new AbortController();
    fetch(`/api/bilibili/${id}`, {
      signal: controller.signal,
      cache: process.env.NODE_ENV === 'development' ? 'no-store' : 'default',
    })
      .then((response) => (response.ok ? response.json() : null))
      .then((data) => setVideo(data))
      .catch(() => {
        if (!controller.signal.aborted) setVideo(null);
      });
    return () => controller.abort();
  }, [id]);

  const name = title ?? video?.title ?? 'B 站视频';
  const vertical = portrait ?? video?.portrait;

  return (
    <figure
      className={clsx(
        'not-prose mx-auto my-8 w-full',
        vertical ? 'max-w-[360px]' : 'md:max-w-[650px]'
      )}
    >
      <div
        className={clsx(
          'relative overflow-hidden rounded-xl bg-zinc-900',
          vertical ? 'aspect-[9/16]' : 'aspect-video'
        )}
      >
        <iframe
          title={name}
          src={`https://player.bilibili.com/player.html?isOutside=true&bvid=${id}&p=1&autoplay=0&danmaku=0`}
          width={640}
          height={360}
          allow="autoplay; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 block h-full w-full border-0"
        />
      </div>
      <figcaption className="mt-2 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 text-sm leading-6">
        <span>
          {name}
          {video?.author && (
            <span className="ml-2 whitespace-nowrap text-xs text-zinc-500 dark:text-zinc-400">
              {video.author}
            </span>
          )}
        </span>
        <a
          href={watchUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center gap-1 text-xs text-zinc-600 underline-offset-2 hover:underline focus-visible:outline-offset-2 dark:text-zinc-300"
        >
          在 B 站观看
          <span
            aria-hidden="true"
            className="icon-[tabler--arrow-up-right] size-4"
          />
        </a>
      </figcaption>
    </figure>
  );
}
