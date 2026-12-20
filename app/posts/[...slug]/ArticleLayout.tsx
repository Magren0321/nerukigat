import { PostContainer } from '@/components/layout/container/PostContainer';
import type { ReactNode } from 'react';
import styles from './ArticleLayout.module.css';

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
      <div className={styles.layout}>
        <div className="w-full min-w-0">{children}</div>
        {toc}
      </div>
    </PostContainer>
  );
}
