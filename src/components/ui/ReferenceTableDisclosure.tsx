import type { ReferenceTable } from '../../types/guide';

export function ReferenceTableDisclosure({
  table,
  clean,
  variant = 'walkthrough',
}: {
  table: ReferenceTable;
  clean: (value: string) => string;
  variant?: 'walkthrough' | 'dlc';
}) {
  const title = clean(table.title);
  const shellClass =
    variant === 'dlc'
      ? 'rounded-[3px] border border-[#ddd6eb] bg-violet-50/40 px-3.5 py-1 dark:border-violet-300/18 dark:bg-[#141029]/80'
      : 'rounded-[3px] border border-[var(--border-subtle)] bg-white/75 px-3 py-1 dark:bg-[#0e0b1f]/80';
  const summaryClass =
    variant === 'dlc'
      ? 'min-h-10 cursor-pointer py-2 text-xs font-semibold text-violet-900 dark:text-violet-200 sm:text-sm'
      : 'min-h-10 cursor-pointer py-2 text-xs font-semibold text-violet-900 dark:text-sky-200 sm:text-sm';
  const dividerClass =
    variant === 'dlc'
      ? 'border-[#ebe6f4] dark:border-violet-300/12'
      : 'border-[var(--border-subtle)]';

  return (
    <details className={shellClass}>
      <summary className={summaryClass}>{title}</summary>
      <div className={`space-y-2 border-t pb-2.5 pt-2 ${dividerClass}`}>
        {table.caption && (
          <p className="text-xs text-slate-600 dark:text-slate-400">
            {clean(table.caption)}
          </p>
        )}
        <div className="overflow-x-auto">
          <table
            aria-label={title}
            className="w-full min-w-[480px] border-collapse text-left text-xs"
          >
            <thead>
              <tr
                className={`border-b font-mono uppercase tracking-wider text-slate-600 dark:text-slate-400 ${dividerClass}`}
              >
                {table.headers.map((header) => (
                  <th
                    key={header}
                    scope="col"
                    className="whitespace-nowrap py-1.5 pr-3 font-semibold"
                  >
                    {clean(header)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody
              className={`divide-y text-slate-800 dark:text-slate-200 ${
                variant === 'dlc'
                  ? 'divide-[#ebe6f4] dark:divide-violet-300/12'
                  : 'divide-[var(--border-subtle)]'
              }`}
            >
              {table.rows.map((row, rowIndex) => (
                <tr key={rowIndex}>
                  {row.map((cell, cellIndex) => (
                    <td
                      key={cellIndex}
                      className={
                        cellIndex === 0
                          ? 'whitespace-nowrap py-1.5 pr-3 font-mono font-semibold text-slate-950 dark:text-violet-100'
                          : cellIndex < row.length - 1
                            ? 'whitespace-nowrap py-1.5 pr-3 font-mono tabular-nums'
                            : 'py-1.5 text-slate-700 dark:text-slate-300'
                      }
                    >
                      {clean(cell)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </details>
  );
}
