import {
  SplitLayout,
  SplitSidebar,
} from '@/components/layout/container/SplitPageLayout';
import { Skeleton, SkeletonFrame } from '@/components/ui/loading/Skeleton';
import clsx from 'clsx';

function RecordGridSkeleton({ flat = false }: { flat?: boolean }) {
  return (
    <div
      className={clsx(
        'grid md:grid-cols-2 md:gap-x-8',
        flat
          ? 'pt-1 lg:gap-x-10 lg:pt-2'
          : 'lg:gap-1 lg:rounded-2xl lg:bg-white/35 lg:p-2 lg:ring-1 lg:ring-zinc-200/75 dark:lg:bg-zinc-900/30 dark:lg:ring-zinc-800'
      )}
    >
      {(flat ? [0, 1, 2, 3, 4, 5] : [0, 1, 2, 3]).map((record) => (
        <div
          key={record}
          className={clsx(
            'grid items-center border-b border-zinc-200/80 dark:border-zinc-800/80',
            flat
              ? 'min-h-14 gap-x-3 gap-y-0.5 py-2.5 md:grid-cols-[minmax(0,1fr)_auto] lg:min-h-16'
              : 'min-h-12 grid-cols-[minmax(0,1fr)_auto] gap-3 py-2 lg:min-h-[76px] lg:gap-4 lg:border-0 lg:px-5 lg:py-3'
          )}
        >
          <div className={flat ? 'flex h-6 items-center' : undefined}>
            <Skeleton className="h-5 w-3/4" />
          </div>
          {flat ? (
            <div className="flex h-5 items-center md:justify-self-end">
              <Skeleton className="h-4 w-24" />
            </div>
          ) : (
            <Skeleton className="h-4 w-12" />
          )}
        </div>
      ))}
    </div>
  );
}

export function CollectionLoading({
  label,
  flat = false,
}: {
  label: string;
  flat?: boolean;
}) {
  return (
    <SkeletonFrame label={label}>
      <SplitLayout aria-hidden="true" className="max-lg:gap-7">
        <SplitSidebar className="md:max-lg:grid md:max-lg:grid-cols-[minmax(0,1fr)_minmax(0,21rem)] md:max-lg:gap-x-10">
          <div>
            <Skeleton className="h-5 w-14" />
            <Skeleton className="mt-3 h-9 w-20" />

            <div className="mt-4 max-w-md space-y-0.5 border-l-2 border-zinc-300/80 pl-3 lg:mt-7 lg:space-y-1 lg:border-0 lg:pl-0 dark:border-zinc-700/80">
              <Skeleton className="h-6 w-full max-w-64 lg:h-7" />
              {flat && (
                <Skeleton className="h-6 w-28 min-[360px]:hidden lg:block" />
              )}
              <Skeleton className="h-5 w-24 lg:mt-2" />
            </div>
          </div>

          <div>
            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 md:max-lg:mt-0 lg:mt-10 lg:grid lg:auto-cols-fr lg:grid-flow-col lg:gap-5 lg:border-t lg:border-zinc-300/80 lg:pt-5 dark:lg:border-zinc-700/80">
              {(flat ? [0] : [0, 1, 2]).map((item) => (
                <div key={item} className="flex items-center gap-1.5 lg:block">
                  <Skeleton className="h-4 w-7 lg:w-9" />
                  <Skeleton className="h-5 w-5 lg:mt-1 lg:h-8 lg:w-10" />
                </div>
              ))}
            </div>

            <Skeleton className="mt-4 h-[3.25rem] w-full rounded-xl lg:mt-8 lg:h-12" />
          </div>
        </SplitSidebar>

        <div className="min-w-0">
          <div className="flex items-end justify-between gap-6 border-b border-zinc-300/80 pb-3 lg:pb-5 dark:border-zinc-700/80">
            <div>
              <Skeleton className="hidden h-5 w-16 lg:block" />
              <Skeleton className="h-7 w-24 sm:h-8 lg:mt-1 lg:h-9 lg:w-28" />
            </div>
            <Skeleton className="hidden h-5 w-12 lg:block" />
          </div>

          {flat ? (
            <RecordGridSkeleton flat />
          ) : (
            <div className="space-y-8 pt-5 sm:space-y-9 lg:space-y-10 lg:pt-7">
              {[0, 1].map((group) => (
                <div key={group}>
                  <div className="mb-2 flex items-end gap-3 lg:mb-3 lg:px-1">
                    <Skeleton className="h-7 w-24" />
                    <Skeleton className="h-4 w-8" />
                  </div>
                  <RecordGridSkeleton />
                </div>
              ))}
            </div>
          )}
        </div>
      </SplitLayout>
    </SkeletonFrame>
  );
}
