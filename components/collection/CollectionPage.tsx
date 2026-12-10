import { SplitPageHeading } from '@/components/layout/container/SplitPageHeading';
import {
  SplitLayout,
  SplitSidebar,
} from '@/components/layout/container/SplitPageLayout';
import { CollectionRecordList } from './CollectionRecordList';
import { CollectionTabs } from './CollectionTabs';
import type {
  CollectionKind,
  CollectionRecord,
  CollectionStatus,
} from './types';

export type {
  CollectionKind,
  CollectionRecord,
  CollectionStatus,
} from './types';

interface CollectionPageProps {
  kind: CollectionKind;
  title: string;
  label: string;
  intro: string;
  source: string;
  statusLabels?: Partial<Record<CollectionStatus, string>>;
  records: CollectionRecord[];
}

const sectionLabels = {
  books: '阅读收藏',
  films: '观影收藏',
  games: '游戏收藏',
};

export function CollectionPage({
  kind,
  title,
  label,
  intro,
  source,
  statusLabels,
  records,
}: CollectionPageProps) {
  const completedCount =
    statusLabels && records.filter((record) => record.status === 'done').length;
  const activeCount =
    statusLabels &&
    records.filter((record) => record.status === 'active').length;

  return (
    <SplitLayout className="max-lg:gap-7">
      <SplitSidebar className="md:max-lg:grid md:max-lg:grid-cols-[minmax(0,1fr)_minmax(0,21rem)] md:max-lg:gap-x-10">
        <div>
          <SplitPageHeading label={label} title={title} />

          <blockquote className="mt-4 max-w-md border-l-2 border-zinc-300/80 pl-3 text-sm leading-6 text-zinc-600 lg:mt-7 lg:border-0 lg:pl-0 lg:text-base lg:leading-7 dark:border-zinc-700/80 dark:text-zinc-300">
            <p>“{intro}”</p>
            <cite className="mt-0.5 block text-xs not-italic leading-5 text-zinc-600 lg:mt-2 lg:text-sm dark:text-zinc-400">
              {source}
            </cite>
          </blockquote>
        </div>

        <div>
          <dl className="mt-5 flex flex-wrap gap-x-5 gap-y-2 md:max-lg:mt-0 lg:mt-10 lg:grid lg:auto-cols-fr lg:grid-flow-col lg:gap-5 lg:border-t lg:border-zinc-300/80 lg:pt-5 dark:lg:border-zinc-700/80">
            <div className="flex items-baseline gap-1.5 lg:block">
              <dt className="text-xs text-zinc-600 dark:text-zinc-400">收录</dt>
              <dd className="font-mono text-sm font-semibold tabular-nums text-zinc-950 lg:mt-1 lg:text-2xl dark:text-zinc-50">
                {records.length}
              </dd>
            </div>
            {statusLabels && (
              <>
                <div className="flex items-baseline gap-1.5 lg:block">
                  <dt className="text-xs text-zinc-600 dark:text-zinc-400">
                    完成
                  </dt>
                  <dd className="font-mono text-sm font-semibold tabular-nums text-zinc-950 lg:mt-1 lg:text-2xl dark:text-zinc-50">
                    {completedCount}
                  </dd>
                </div>
                <div className="flex items-baseline gap-1.5 lg:block">
                  <dt className="text-xs text-zinc-600 dark:text-zinc-400">
                    进行中
                  </dt>
                  <dd className="font-mono text-sm font-semibold tabular-nums text-blue-700 lg:mt-1 lg:text-2xl dark:text-blue-300">
                    {activeCount}
                  </dd>
                </div>
              </>
            )}
          </dl>

          <div className="mt-4 lg:mt-8">
            <CollectionTabs activeKind={kind} />
          </div>
        </div>
      </SplitSidebar>

      <section aria-labelledby="records-heading" className="min-w-0">
        <div className="flex items-end justify-between gap-6 border-b border-zinc-300/80 pb-3 lg:pb-5 dark:border-zinc-700/80">
          <div>
            <p className="hidden text-sm text-zinc-600 lg:block dark:text-zinc-400">
              {sectionLabels[kind]}
            </p>
            <h2
              id="records-heading"
              className="text-xl font-bold tracking-tight text-zinc-950 sm:text-2xl lg:mt-1 lg:text-3xl dark:text-zinc-50"
            >
              收藏目录
            </h2>
          </div>
          <span className="hidden shrink-0 font-mono text-sm tabular-nums text-zinc-600 lg:block dark:text-zinc-400">
            {records.length} 项
          </span>
        </div>

        <CollectionRecordList
          kind={kind}
          records={records}
          statusLabels={statusLabels}
        />
      </section>
    </SplitLayout>
  );
}
