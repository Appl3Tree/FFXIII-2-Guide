import { useRef, useState } from 'react';
import { AlertTriangle, Cloud, GitMerge, HardDrive } from 'lucide-react';
import { useGuideProgress } from '../../hooks/useGuideProgress';
import { getProgressItemLabel } from '../../lib/labels';
import { hasMeaningfulProgress } from '../../lib/storage';
import { ModalShell } from './ModalShell';

const EPISODE_NOTE_LABELS = new Map<string, string>([
  ['ep-01', 'Episode 1'],
  ['ep-02', 'Episode 2'],
  ['ep-03a', 'Episode 3A'],
  ['ep-03b', 'Episode 3B'],
  ['ep-04', 'Episode 4'],
  ['ep-05', 'Episode 5'],
  ['ep-06', 'Episode 6'],
  ['ep-postgame', 'Postgame & Cleanup'],
  ['global', 'General Notes'],
]);

function formatNoteSectionName(key: string): string {
  const known = EPISODE_NOTE_LABELS.get(key.toLowerCase());
  if (known) return known;
  return key
    .replace(/[-_]+/g, ' ')
    .replace(/\b\w/g, (ch) => ch.toUpperCase());
}

export function SyncConflictModal() {
  const { conflict, resolveConflict, state } = useGuideProgress();
  const [busy, setBusy] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const combineBtnRef = useRef<HTMLButtonElement>(null);

  if (!conflict) return null;

  const spoilerSafe = state.preferences.spoilerSafe;
  const isEmptyCloudMigration =
    conflict.reason !== 'concurrent-write' && !hasMeaningfulProgress(conflict.cloud);

  const handleChoose = async (choice: 'local' | 'cloud' | 'merge') => {
    setBusy(true);
    setErrorMsg(null);
    let failed = false;
    try {
      await resolveConflict(choice);
    } catch {
      failed = true;
      setErrorMsg("Couldn't save your choice right now. Check your connection and try again.");
    } finally {
      setBusy(false);
      if (failed) {
        window.requestAnimationFrame(() => combineBtnRef.current?.focus());
      }
    }
  };

  const formattedNoteSections = conflict.differingNoteKeys.map(formatNoteSectionName);
  const localReviewedCount = conflict.local.preferences.reviewedCutoffs?.length ?? 0;
  const cloudReviewedCount = conflict.cloud.preferences.reviewedCutoffs?.length ?? 0;
  const localReviewedSet = new Set(conflict.local.preferences.reviewedCutoffs ?? []);
  const cloudReviewedSet = new Set(conflict.cloud.preferences.reviewedCutoffs ?? []);
  const localOnlyReviewedCount = [...localReviewedSet].filter(
    (id) => !cloudReviewedSet.has(id),
  ).length;
  const cloudOnlyReviewedCount = [...cloudReviewedSet].filter(
    (id) => !localReviewedSet.has(id),
  ).length;

  return (
    <ModalShell
      open={Boolean(conflict)}
      dismissible={false}
      titleId="sync-conflict-title"
      title={isEmptyCloudMigration ? 'Combine Your Progress?' : 'Choose Which Progress to Keep'}
      subtitle={
        conflict.reason === 'concurrent-write'
          ? 'Your progress was also updated on another tab or device. Saving paused automatically so nothing is lost.'
          : isEmptyCloudMigration
            ? 'This browser has progress, but your account has no progress saved for this guide yet. Choose what you want to keep.'
            : 'This device and your account have different progress saved. Pick which version to keep, or combine them.'
      }
      maxWidthClass="max-w-2xl"
    >
      <div className="space-y-4">
        <div className="flex items-start gap-3 rounded-[3px] border border-amber-300/70 bg-amber-50 p-3.5 text-sm text-amber-950 dark:border-amber-400/25 dark:bg-amber-500/10 dark:text-amber-200">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <p>
            <strong>Recommended:</strong> Combine Both{' '}
            {conflict.base
              ? 'keeps new checkmarks, warning reviews, and notes from both devices without bringing back items you unchecked or warnings you marked unread.'
              : 'keeps the checkmarks, reviewed warnings, and notes from both saves.'}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="min-w-0 rounded-[3px] border border-slate-200 bg-slate-50/70 p-3.5 dark:border-violet-300/18 dark:bg-crux-950/60">
            <h3 className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-violet-100">
              <HardDrive className="h-4 w-4 text-slate-500 dark:text-violet-300/80" aria-hidden="true" />
              This Device
            </h3>
            <p className="mt-0.5 text-xs tabular-nums text-slate-600 dark:text-slate-400">
              {Object.keys(conflict.local.checked).length} checked ·{' '}
              {Object.keys(conflict.local.notes).length}{' '}
              {Object.keys(conflict.local.notes).length === 1 ? 'note' : 'notes'}
              {(localReviewedCount > 0 || cloudReviewedCount > 0) &&
                ` · ${localReviewedCount} ${localReviewedCount === 1 ? 'warning' : 'warnings'} reviewed`}
            </p>
            <p className="mt-2.5 text-xs font-medium text-slate-600 dark:text-slate-400">
              Only on this device ({conflict.localOnlyKeys.length}):
            </p>
            <ul className="mt-1.5 max-h-36 space-y-1 overflow-y-auto text-xs text-slate-700 dark:text-slate-200">
              {conflict.localOnlyKeys.length === 0 ? (
                <li className="italic text-slate-500 dark:text-slate-400">None</li>
              ) : (
                conflict.localOnlyKeys.slice(0, 25).map((k) => (
                  <li key={k} className="truncate">
                    • {getProgressItemLabel(k, spoilerSafe)}
                  </li>
                ))
              )}
              {conflict.localOnlyKeys.length > 25 && (
                <li className="tabular-nums text-slate-500 dark:text-slate-400">
                  +{conflict.localOnlyKeys.length - 25} more
                </li>
              )}
            </ul>
          </div>

          <div className="min-w-0 rounded-[3px] border border-slate-200 bg-slate-50/70 p-3.5 dark:border-violet-300/18 dark:bg-crux-950/60">
            <h3 className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-violet-100">
              <Cloud className="h-4 w-4 text-violet-700 dark:text-violet-400" aria-hidden="true" />
              Cloud Save
            </h3>
            <p className="mt-0.5 text-xs tabular-nums text-slate-600 dark:text-slate-400">
              {Object.keys(conflict.cloud.checked).length} checked ·{' '}
              {Object.keys(conflict.cloud.notes).length}{' '}
              {Object.keys(conflict.cloud.notes).length === 1 ? 'note' : 'notes'}
              {(localReviewedCount > 0 || cloudReviewedCount > 0) &&
                ` · ${cloudReviewedCount} ${cloudReviewedCount === 1 ? 'warning' : 'warnings'} reviewed`}
            </p>
            <p className="mt-2.5 text-xs font-medium text-slate-600 dark:text-slate-400">
              Only in cloud save ({conflict.cloudOnlyKeys.length}):
            </p>
            <ul className="mt-1.5 max-h-36 space-y-1 overflow-y-auto text-xs text-slate-700 dark:text-slate-200">
              {conflict.cloudOnlyKeys.length === 0 ? (
                <li className="italic text-slate-500 dark:text-slate-400">None</li>
              ) : (
                conflict.cloudOnlyKeys.slice(0, 25).map((k) => (
                  <li key={k} className="truncate">
                    • {getProgressItemLabel(k, spoilerSafe)}
                  </li>
                ))
              )}
              {conflict.cloudOnlyKeys.length > 25 && (
                <li className="tabular-nums text-slate-500 dark:text-slate-400">
                  +{conflict.cloudOnlyKeys.length - 25} more
                </li>
              )}
            </ul>
          </div>
        </div>

        {formattedNoteSections.length > 0 && (
          <p className="break-words text-xs text-slate-600 dark:text-slate-400">
            Different personal notes in {formattedNoteSections.length}{' '}
            {formattedNoteSections.length === 1 ? 'section' : 'sections'}:{' '}
            <span className="font-medium text-slate-800 dark:text-slate-200">
              {formattedNoteSections.join(', ')}
            </span>
          </p>
        )}

        {(localOnlyReviewedCount > 0 || cloudOnlyReviewedCount > 0) && (
          <p className="text-xs tabular-nums text-slate-600 dark:text-slate-400">
            Reviewed warnings differ:{' '}
            <span className="font-medium text-slate-800 dark:text-slate-200">
              {localOnlyReviewedCount} only on this device, {cloudOnlyReviewedCount} only in cloud
              save
            </span>
            .
          </p>
        )}

        {errorMsg && (
          <p
            role="alert"
            className="rounded-[3px] border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-900 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-200"
          >
            {errorMsg}
          </p>
        )}

        <div className="flex flex-col gap-2 pt-2 sm:flex-row">
          <button
            ref={combineBtnRef}
            data-dialog-initial-focus
            type="button"
            disabled={busy}
            onClick={() => handleChoose('merge')}
            className="flex h-11 flex-1 items-center justify-center gap-2 rounded-[3px] bg-violet-700 px-4 text-sm font-semibold text-white hover:bg-violet-800 disabled:opacity-50 dark:bg-violet-600 dark:hover:bg-violet-500"
          >
            <GitMerge className="h-4 w-4" aria-hidden="true" />
            Combine Both
          </button>
          <button
            type="button"
            disabled={busy}
            onClick={() => handleChoose('cloud')}
            className="flex h-11 flex-1 items-center justify-center gap-2 rounded-[3px] border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-900 transition hover:bg-slate-50 disabled:opacity-50 dark:border-violet-300/18 dark:bg-crux-800/80 dark:text-violet-100 dark:hover:bg-crux-800"
          >
            <Cloud className="h-4 w-4" aria-hidden="true" />
            Use Cloud Save
          </button>
          <button
            type="button"
            disabled={busy}
            onClick={() => handleChoose('local')}
            className="flex h-11 flex-1 items-center justify-center gap-2 rounded-[3px] border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-900 transition hover:bg-slate-50 disabled:opacity-50 dark:border-violet-300/18 dark:bg-crux-800/80 dark:text-violet-100 dark:hover:bg-crux-800"
          >
            <HardDrive className="h-4 w-4" aria-hidden="true" />
            Use This Device
          </button>
        </div>
      </div>
    </ModalShell>
  );
}
