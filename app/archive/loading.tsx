import {
  SplitLayout,
  SplitPageContainer,
} from '@/components/layout/container/SplitPageLayout';
import { Skeleton, SkeletonFrame } from '@/components/ui/loading/Skeleton';

export default function ArchiveLoading() {
  return (
    <SplitPageContainer animated={false}>
      <SkeletonFrame label="正在加载文章归档">
        <SplitLayout>
          <div>
            <Skeleton className="h-5 w-16" />
            <Skeleton className="mt-3 h-10 w-24 lg:h-12" />
            <Skeleton className="mt-5 h-5 w-28" />
          </div>

          <div className="min-w-0 space-y-10">
            {[0, 1].map((group) => (
              <div key={group}>
                <Skeleton className="mb-5 h-7 w-14" />
                <div className="space-y-4">
                  {[0, 1, 2, 3].map((row) => (
                    <div
                      key={row}
                      className="flex items-start justify-between gap-3 border-b border-zinc-200 pb-4 last:border-b-0 dark:border-zinc-700"
                    >
                      <div className="flex min-w-0 flex-1 gap-3">
                        <Skeleton className="h-5 w-10 shrink-0" />
                        <Skeleton className="h-5 w-2/3" />
                      </div>
                      <div className="hidden shrink-0 gap-2 lg:flex">
                        <Skeleton className="h-6 w-14 rounded-md" />
                        <Skeleton className="h-6 w-10 rounded-md" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </SplitLayout>
      </SkeletonFrame>
    </SplitPageContainer>
  );
}
