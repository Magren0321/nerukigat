import clsx from 'clsx';
import type {
  CollectionKind,
  CollectionRecord,
  CollectionStatus,
} from './types';

interface RecordGroup {
  key: string;
  label: string;
  records: CollectionRecord[];
}

function groupRecords(records: CollectionRecord[]): RecordGroup[] {
  const groups = new Map<string, RecordGroup>();

  records.forEach((record) => {
    const rawLabel = record.time || '待定';
    const label = rawLabel === '待定' ? '计划清单' : rawLabel;
    const existingGroup = groups.get(rawLabel);

    if (existingGroup) {
      existingGroup.records.push(record);
      return;
    }

    groups.set(rawLabel, {
      key: rawLabel,
      label,
      records: [record],
    });
  });

  return Array.from(groups.values());
}

function RecordItem({
  record,
  statusLabels,
  flat,
}: {
  record: CollectionRecord;
  statusLabels?: Partial<Record<CollectionStatus, string>>;
  flat: boolean;
}) {
  const statusLabel = record.status && statusLabels?.[record.status];
  const Title = flat ? 'h3' : 'h4';
  const details = flat
    ? record.note
    : [record.meta, record.note].filter(Boolean).join(' / ');

  return (
    <li
      className={clsx(
        'grid items-center border-b border-zinc-200/80 dark:border-zinc-800/80',
        statusLabels && 'grid-cols-[minmax(0,1fr)_auto] gap-3 lg:gap-4',
        flat
          ? 'min-h-14 gap-x-3 gap-y-0.5 py-2.5 md:grid-cols-[minmax(0,1fr)_auto] lg:min-h-16'
          : 'min-h-12 py-2 motion-reduce:transition-none lg:min-h-[76px] lg:rounded-xl lg:border-0 lg:px-5 lg:py-3 lg:transition-colors lg:duration-200 lg:hover:bg-zinc-100/55 dark:lg:hover:bg-zinc-800/50'
      )}
    >
      <div className="min-w-0">
        <Title
          className={clsx(
            'break-words font-semibold leading-6 text-zinc-900 dark:text-zinc-100',
            flat ? 'text-base lg:text-[17px]' : 'text-[15px]'
          )}
        >
          {record.title}
        </Title>
        {details && (
          <p className="mt-0.5 break-words text-xs leading-5 text-zinc-600 dark:text-zinc-400">
            {details}
          </p>
        )}
      </div>

      {flat && record.meta && (
        <p className="flex min-w-0 items-center gap-1.5 text-xs leading-5 text-zinc-600 md:justify-self-end dark:text-zinc-400">
          <span
            aria-hidden="true"
            className={clsx(
              'size-3.5 shrink-0',
              record.meta.startsWith('PC')
                ? 'icon-[ph--desktop]'
                : 'icon-[ph--game-controller]'
            )}
          />
          {record.meta}
        </p>
      )}

      {statusLabels && (
        <span
          className={clsx(
            'whitespace-nowrap text-right text-xs font-medium',
            record.status === 'active'
              ? 'text-blue-700 dark:text-blue-300'
              : 'text-zinc-600 dark:text-zinc-400'
          )}
        >
          {statusLabel ?? '未记录'}
        </span>
      )}
    </li>
  );
}

function RecordGrid({
  records,
  statusLabels,
  flat = false,
}: {
  records: CollectionRecord[];
  statusLabels?: Partial<Record<CollectionStatus, string>>;
  flat?: boolean;
}) {
  return (
    <ul
      role="list"
      className={clsx(
        'grid md:grid-cols-2 md:gap-x-8',
        flat
          ? 'pt-1 lg:gap-x-10 lg:pt-2'
          : 'lg:gap-1 lg:rounded-2xl lg:bg-white/35 lg:p-2 lg:ring-1 lg:ring-zinc-200/75 dark:lg:bg-zinc-900/30 dark:lg:ring-zinc-800'
      )}
    >
      {records.map((record) => (
        <RecordItem
          key={`${record.title}-${record.meta ?? record.time ?? 'record'}`}
          record={record}
          statusLabels={statusLabels}
          flat={flat}
        />
      ))}
    </ul>
  );
}

export function CollectionRecordList({
  kind,
  records,
  statusLabels,
}: {
  kind: CollectionKind;
  records: CollectionRecord[];
  statusLabels?: Partial<Record<CollectionStatus, string>>;
}) {
  if (records.length === 0) {
    return (
      <div className="mt-5 rounded-2xl bg-white/35 px-6 py-12 text-center ring-1 ring-zinc-200/80 lg:mt-7 lg:py-20 dark:bg-zinc-900/30 dark:ring-zinc-800">
        <span
          aria-hidden="true"
          className="icon-[ph--tray] mx-auto block size-7 text-zinc-400"
        />
        <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-400">
          这里还没有记录。
        </p>
      </div>
    );
  }

  if (kind === 'games') {
    return <RecordGrid records={records} flat />;
  }

  const groups = groupRecords(records);
  const unitLabel = kind === 'books' ? '本' : '部';

  return (
    <div className="space-y-8 pt-5 sm:space-y-9 lg:space-y-10 lg:pt-7">
      {groups.map((group) => (
        <section key={group.key}>
          <div className="mb-2 flex items-baseline gap-3 lg:mb-3 lg:px-1">
            <h3 className="text-lg font-bold tracking-tight text-zinc-900 lg:text-xl dark:text-zinc-100">
              {group.label}
            </h3>
            <span className="font-mono text-xs tabular-nums text-zinc-600 dark:text-zinc-400">
              {group.records.length} {unitLabel}
            </span>
          </div>

          <RecordGrid records={group.records} statusLabels={statusLabels} />
        </section>
      ))}
    </div>
  );
}
