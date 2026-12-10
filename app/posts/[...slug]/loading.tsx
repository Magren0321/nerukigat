import { Skeleton, SkeletonFrame } from '@/components/ui/loading/Skeleton';
import { ArticleLayout } from './ArticleLayout';

const paragraphs = [
  ['w-full', 'w-11/12', 'w-full', 'w-2/3'],
  ['w-11/12', 'w-full', 'w-4/5'],
  ['w-full', 'w-5/6', 'w-3/5'],
];

const tocWidths = ['w-24', 'w-32', 'w-20', 'w-28', 'w-16'];

export default function PostLoading() {
  return (
    <SkeletonFrame label="正在加载文章详情">
      <ArticleLayout
        animated={false}
        toc={
          <div aria-hidden="true" className="hidden w-full space-y-3 pl-2 lg:block">
            {tocWidths.map((width) => (
              <Skeleton key={width} className={`h-4 ${width}`} />
            ))}
          </div>
        }
      >
        <div aria-hidden="true" className="mb-8 flex flex-col items-center gap-1.5">
          <Skeleton className="h-7 w-4/5 max-w-sm" />
          <Skeleton className="h-3 w-36" />
        </div>
        <div aria-hidden="true" className="space-y-7 lg:space-y-8">
          {paragraphs.map((widths, paragraphIndex) => (
            <div key={paragraphIndex} className="space-y-3 lg:space-y-4">
              {widths.map((width, lineIndex) => (
                <Skeleton key={lineIndex} className={`h-4 ${width}`} />
              ))}
            </div>
          ))}
        </div>
      </ArticleLayout>
    </SkeletonFrame>
  );
}
