'use client';

import clsx from 'clsx';
import type { ImageProps } from 'next/image';
import NextImage from 'next/image';
import type { DetailedHTMLProps, ImgHTMLAttributes } from 'react';
import { useState } from 'react';
import { PhotoView } from './PreviewImage';

export const Image = (
  props: DetailedHTMLProps<
    ImgHTMLAttributes<HTMLImageElement>,
    HTMLImageElement
  >
) => {
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');
  const [isPortrait, setIsPortrait] = useState(false);

  const width = typeof props.width === 'number' ? props.width : 1200;
  const height = typeof props.height === 'number' ? props.height : 800;

  return (
    <span className="block">
      <span
        data-image-frame
        className={clsx(
          'relative block md:mx-auto',
          isPortrait ? 'md:max-w-[450px]' : 'md:max-w-[650px]'
        )}
      >
        <PhotoView src={typeof props.src === 'string' ? props.src : undefined}>
          <NextImage
            {...(props as ImageProps)}
            alt={props.alt ?? ''}
            width={width}
            height={height}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1200px"
            onLoad={(event) => {
              const img = event.currentTarget;
              setIsPortrait(img.naturalHeight > img.naturalWidth);
              setStatus('ready');
            }}
            onError={() => setStatus('error')}
            className={clsx(
              'h-auto w-full rounded-xl transition-opacity duration-500 motion-reduce:transition-none',
              status === 'ready' ? 'opacity-100' : 'opacity-0'
            )}
            loading="lazy"
          />
        </PhotoView>
        <span
          aria-hidden={status !== 'error'}
          className={clsx(
            'pointer-events-none absolute inset-0 grid place-items-center rounded-xl bg-zinc-300 px-2 text-center text-sm text-zinc-600 transition-opacity duration-500 motion-reduce:transition-none dark:bg-zinc-800 dark:text-zinc-300',
            status === 'loading' && 'motion-safe:animate-pulse',
            status === 'ready' && 'opacity-0'
          )}
        >
          {status === 'error' && '图片加载失败'}
        </span>
      </span>
      {props.alt && (
        <span data-image-caption className="mb-8 block text-center italic">
          ◭ {props.alt}
        </span>
      )}
    </span>
  );
};
