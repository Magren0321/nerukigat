import { PostContainer } from '@/components/layout/container/PostContainer';
import type { ReactNode } from 'react';

export function ArticleLayout({
  children,
  toc,
  animated,
}: {
  children: ReactNode;
  toc: ReactNode;
  animated?: boolean;
}) {
  return (
    <PostContainer animated={animated}>
      <div className="relative grid min-h-[120px] lg:grid-cols-[minmax(0,820px)_240px] lg:justify-center lg:gap-14 xl:gap-16">
        <div className="w-full min-w-0">{children}</div>
        {toc}
      </div>
    </PostContainer>
  );
}
