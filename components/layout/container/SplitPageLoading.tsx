import { Skeleton, SkeletonFrame } from '@/components/ui/loading/Skeleton';
import { SplitLayout, SplitPageContainer } from './SplitPageLayout';

export function SplitPageLoading({ label }: { label: string }) {
  return (
    <SplitPageContainer animated={false}>
      <SkeletonFrame label={label}>
        <SplitLayout>
          <div>
            <Skeleton className="h-5 w-16" />
            <Skeleton className="mt-3 h-12 w-36 rounded-lg" />
            <Skeleton className="mt-5 h-5 w-28" />
            <div className="mt-8 hidden grid-cols-2 gap-x-6 gap-y-3 border-t border-zinc-200 pt-6 lg:grid dark:border-zinc-800">
              {Array.from({ length: 8 }, (_, index) => (
                <Skeleton key={index} className="h-4 w-20" />
              ))}
            </div>
          </div>

          <div className="min-w-0">
            {Array.from({ length: 5 }, (_, index) => (
              <div
                key={index}
                className="border-b border-zinc-200 py-5 last:border-b-0 dark:border-zinc-800"
              >
                <Skeleton className="h-6 w-2/3" />
                <Skeleton className="mt-3 h-4 w-full" />
                <Skeleton className="mt-3 h-4 w-40" />
                <Skeleton className="mt-3 h-4 w-28" />
              </div>
            ))}
          </div>
        </SplitLayout>
      </SkeletonFrame>
    </SplitPageContainer>
  );
}
