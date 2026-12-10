import {
  SplitLayout,
  SplitPageContainer,
  SplitSidebar,
} from '@/components/layout/container/SplitPageLayout';
import { Skeleton, SkeletonFrame } from '@/components/ui/loading/Skeleton';

export default function FriendsLoading() {
  return (
    <SplitPageContainer animated={false}>
      <SkeletonFrame label="正在加载友链">
        <SplitLayout aria-hidden="true" wideContent>
          <SplitSidebar>
            <Skeleton className="h-5 w-14" />
            <Skeleton className="mt-3 h-9 w-16" />
            <Skeleton className="mt-4 h-7 w-56 max-w-full" />
            <Skeleton className="mt-3 h-5 w-32" />
          </SplitSidebar>

          <div className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-[repeat(auto-fill,minmax(min(100%,13rem),1fr))]">
            {Array.from({ length: 9 }, (_, index) => (
              <div
                key={index}
                className="grid min-h-[84px] grid-cols-[2.5rem_minmax(0,1fr)] items-start gap-3 rounded-xl bg-zinc-200/35 p-3 dark:bg-zinc-800/35"
              >
                <Skeleton className="size-10 rounded-full" />
                <div className="min-w-0">
                  <Skeleton className="h-4 w-1/2" />
                  <Skeleton className="mt-2 h-3.5 w-full" />
                  <Skeleton className="mt-1.5 h-3.5 w-3/4" />
                </div>
              </div>
            ))}
          </div>
        </SplitLayout>
      </SkeletonFrame>
    </SplitPageContainer>
  );
}
