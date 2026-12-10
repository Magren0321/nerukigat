import clsx from 'clsx';
import type { ReactNode } from 'react';

export function Skeleton({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={clsx('rounded bg-zinc-200 dark:bg-zinc-800', className)}
    />
  );
}

export function SkeletonFrame({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <div
      role="status"
      aria-label={label}
      aria-busy="true"
      className="animate-pulse motion-reduce:animate-none"
    >
      {children}
    </div>
  );
}
