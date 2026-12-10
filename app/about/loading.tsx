import {
  SplitLayout,
  SplitPageContainer,
  SplitSidebar,
} from '@/components/layout/container/SplitPageLayout';
import { Skeleton, SkeletonFrame } from '@/components/ui/loading/Skeleton';

export default function AboutLoading() {
  return (
    <SplitPageContainer animated={false}>
      <SkeletonFrame label="正在加载关于页面">
        <SplitLayout aria-hidden="true">
          <SplitSidebar>
            <Skeleton className="h-5 w-12" />
            <Skeleton className="mt-3 h-9 w-24" />
            <div className="mt-8 hidden space-y-3 lg:block">
              {Array.from({ length: 6 }, (_, index) => (
                <Skeleton key={index} className="h-5 w-20" />
              ))}
            </div>
          </SplitSidebar>

          <div className="min-w-0">
            <Skeleton className="h-7 w-36" />
            <div className="mt-5 space-y-3 border-l-4 border-zinc-200 py-1 pl-4 dark:border-zinc-800">
              <Skeleton className="h-4 w-2/3" />
              <Skeleton className="h-4 w-1/2" />
            </div>

            <Skeleton className="mt-8 h-7 w-28" />
            <div className="mt-5 space-y-3 lg:space-y-4">
              {['w-full', 'w-11/12', 'w-4/5', 'w-full', 'w-7/12'].map(
                (width, index) => (
                  <Skeleton key={index} className={`h-4 ${width}`} />
                )
              )}
            </div>
          </div>
        </SplitLayout>
      </SkeletonFrame>
    </SplitPageContainer>
  );
}
