import { useLayoutEffect, useRef, useState, type ChangeEvent } from 'react';
import { Download, RotateCcw, Upload } from 'lucide-react';
import { useGuideProgress } from '../../hooks/useGuideProgress';
import { clearCompanionPickups } from '../../lib/companionStorage';
import { MAX_IMPORT_BYTES } from '../../lib/storage';
import { ModalShell } from './ModalShell';

interface BackupModalProps {
  open: boolean;
  onClose: () => void;
}

function toFriendlyImportError(err: unknown): string {
  const msg = err instanceof Error ? err.message : '';
  if (/active account or sync state changed|sign-in changed/i.test(msg)) {
    return 'Your sign-in changed while this window was open. Reopen Backup & Restore and choose the file again.';
  }
  if (/empty/i.test(msg)) {
    return 'That file is empty.';
  }
  if (/maximum allowed size|1 MB/i.test(msg)) {
    return 'That file is too large to be a guide backup.';
  }
  if (/belongs to guide|different guide|guideSlug/i.test(msg)) {
    return 'That backup file is for a different guide.';
  }
  if (/JSON|format|schema|object|version|disallowed|invalid|exceeds/i.test(msg)) {
    return "That file doesn't look like a Final Fantasy XIII-2 guide backup.";
  }
  return "Couldn't restore that file. Make sure you chose a backup downloaded from this guide.";
}

export function BackupModal({ open, onClose }: BackupModalProps) {
  const { exportBackup, getAuthGeneration, importBackup, resetProgress, state, user } =
    useGuideProgress();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const importGenRef = useRef(0);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [resetGeneration, setResetGeneration] = useState<number>();
  const confirmReset = resetGeneration === getAuthGeneration();
  const resetButton = useRef<HTMLButtonElement>(null);
  const cancelReset = useRef<HTMLButtonElement>(null);
  const resetVisited = useRef(false);

  useLayoutEffect(() => {
    if (!open) {
      importGenRef.current += 1;
      resetVisited.current = false;
      setResetGeneration(undefined);
      setStatusMsg(null);
      setErrorMsg(null);
      return;
    }
    if (confirmReset) {
      resetVisited.current = true;
      cancelReset.current?.focus();
    } else if (resetVisited.current) {
      resetVisited.current = false;
      resetButton.current?.focus();
    }
  }, [open, confirmReset]);

  useLayoutEffect(() => () => { importGenRef.current += 1; }, []);

  const handleExport = () => {
    setErrorMsg(null);
    let json: string;
    try {
      json = exportBackup();
    } catch {
      setErrorMsg('This save is too large to download as a backup. Shorten your notes and try again.');
      setStatusMsg(null);
      return;
    }
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ff13-2-guide-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setStatusMsg('Backup file downloaded.');
  };

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const gen = ++importGenRef.current;
    const accountGeneration = getAuthGeneration();
    setErrorMsg(null);
    setStatusMsg(null);
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > MAX_IMPORT_BYTES) {
      setErrorMsg('That file is too large to be a guide backup.');
      e.target.value = '';
      return;
    }
    try {
      const text = await file.text();
      if (gen !== importGenRef.current) return;
      const res = importBackup(text, accountGeneration);
      const itemsLabel = res.checkedCount === 1 ? 'item' : 'items';
      const notesLabel = res.notesCount === 1 ? 'note' : 'notes';
      setStatusMsg(
        `Restored ${res.checkedCount} completed ${itemsLabel} and ${res.notesCount} ${notesLabel}. Device-only pickup checks are unchanged.`,
      );
    } catch (err) {
      if (gen !== importGenRef.current) return;
      setErrorMsg(toFriendlyImportError(err));
    } finally {
      e.target.value = '';
    }
  };

  const handleReset = () => {
    importGenRef.current += 1;
    if (resetGeneration === undefined) return;
    setResetGeneration(undefined);
    try {
      resetProgress(resetGeneration);
      clearCompanionPickups(user?.uid ?? null);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'No progress was cleared.');
      setStatusMsg(null);
      return;
    }
    setStatusMsg(
      user
        ? 'Cleared your checklist, reviewed warnings, and notes. Your cloud save will update automatically.'
        : 'Cleared your checklist, reviewed warnings, and notes.',
    );
  };

  const checkedCount = Object.keys(state.checked).length;
  const notesCount = Object.keys(state.notes).length;
  const reviewedCount = state.preferences.reviewedCutoffs?.length ?? 0;

  return (
    <ModalShell
      open={open}
      onClose={() => { importGenRef.current += 1; onClose(); }}
      titleId="backup-modal-title"
      title="Backup & Restore"
      subtitle="Download a copy of your checklist and notes, or restore from a saved file."
    >
      <div className="space-y-4">
        <div className="rounded-[3px] border border-slate-200 bg-slate-50/80 p-3.5 text-sm text-slate-700 dark:border-violet-300/18 dark:bg-crux-950/60 dark:text-slate-300">
          Currently tracking{' '}
          <strong className="font-semibold tabular-nums text-slate-900 dark:text-violet-100">
            {checkedCount}
          </strong>{' '}
          completed {checkedCount === 1 ? 'item' : 'items'}
          {reviewedCount > 0 ? ', ' : ' and '}
          <strong className="font-semibold tabular-nums text-slate-900 dark:text-violet-100">
            {notesCount}
          </strong>{' '}
          personal {notesCount === 1 ? 'note' : 'notes'}
          {reviewedCount > 0 && (
            <>
              , and{' '}
              <strong className="font-semibold tabular-nums text-slate-900 dark:text-violet-100">
                {reviewedCount}
              </strong>{' '}
              reviewed {reviewedCount === 1 ? 'warning' : 'warnings'}
            </>
          )}
          .
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <button
            type="button"
            onClick={handleExport}
            className="flex h-11 items-center justify-center gap-2 rounded-[3px] bg-violet-700 px-4 text-sm font-semibold text-white transition hover:bg-violet-800 dark:bg-violet-600 dark:hover:bg-violet-500"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            Download Backup
          </button>
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="flex h-11 items-center justify-center gap-2 rounded-[3px] border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-900 transition hover:bg-slate-50 dark:border-violet-300/18 dark:bg-crux-800/80 dark:text-violet-100 dark:hover:bg-crux-800"
          >
            <Upload className="h-4 w-4" aria-hidden="true" />
            Restore from File
          </button>
          <input
            ref={fileInputRef}
            type="file"
            tabIndex={-1}
            aria-hidden="true"
            accept="application/json,.json"
            onChange={handleFileChange}
            className="sr-only"
          />
        </div>

        {statusMsg && (
          <p
            role="status"
            className="rounded-[3px] border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-medium text-emerald-900 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-200"
          >
            {statusMsg}
          </p>
        )}
        {errorMsg && (
          <p
            role="alert"
            className="rounded-[3px] border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-medium text-rose-900 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-200"
          >
            {errorMsg}
          </p>
        )}

        <div className="border-t border-slate-200 pt-4 dark:border-violet-300/18">
          {!confirmReset ? (
            <button
              type="button"
              ref={resetButton}
              onClick={() => setResetGeneration(getAuthGeneration())}
              className="inline-flex h-10 items-center gap-2 rounded-[3px] border border-rose-200 px-3.5 text-xs font-medium text-rose-700 transition hover:bg-rose-50 dark:border-rose-500/30 dark:text-rose-300 dark:hover:bg-rose-500/10"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Reset All Progress
            </button>
          ) : (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-[3px] border border-rose-200 bg-rose-50 p-3 dark:border-rose-500/30 dark:bg-rose-500/10">
              <p className="text-xs font-medium text-rose-900 dark:text-rose-200">
                Clear your checklist, reviewed warnings, and notes? Your bookmark and settings will
                stay.{user ? ' Your synced cloud save will be cleared too.' : ''}
              </p>
              <div className="flex gap-2">
                <button
                  type="button"
                  ref={cancelReset}
                  onClick={() => setResetGeneration(undefined)}
                  className="rounded-[3px] border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:bg-slate-50 dark:border-violet-300/18 dark:bg-crux-900 dark:text-slate-200 dark:hover:bg-crux-800"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="rounded-[3px] bg-rose-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-rose-700"
                >
                  Confirm Reset
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </ModalShell>
  );
}
