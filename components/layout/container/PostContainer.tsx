import clsx from 'clsx';
import React from 'react';
import { AnimateContainer } from './AnimatieContainer';
import { PageContainer } from './PageContainer';

export const PostContainer = ({
  children,
  className,
  animated = true,
}: {
  children: React.ReactNode;
  className?: string;
  animated?: boolean;
}) => {
  return (
    <PageContainer className={clsx('mb-[120px] mt-10 lg:mt-20', className)}>
      {animated ? <AnimateContainer>{children}</AnimateContainer> : children}
    </PageContainer>
  );
};
