import { useId } from 'react';
import { PLAYSTYLE_META } from '../../data/progressIds';
import { isPlaystyleMode, updateCompanion } from '../../lib/companionStorage';
import type { PlaystyleMode } from '../../types/guide';

const OPTION_CLASS = 'bg-white text-slate-900 dark:bg-[#130f26] dark:text-slate-100';

export function PlaystyleSelect({ playstyle }: { playstyle: PlaystyleMode }) {
  const descriptionId = useId();
  return (
    <div className="min-w-0 space-y-1.5">
      <label className="flex flex-wrap items-center gap-x-2 gap-y-1">
        <span className="crux-eyebrow">Playstyle</span>
        <select
          value={playstyle}
          onChange={(event) => {
            if (isPlaystyleMode(event.target.value)) updateCompanion({ playstyle: event.target.value });
          }}
          aria-describedby={descriptionId}
          className="min-h-11 max-w-full cursor-pointer rounded-[2px] border border-[var(--border-crux)] bg-[var(--bg-surface)] px-2.5 py-1 text-base font-semibold text-[var(--text-primary)] sm:text-sm"
        >
          <option value="story" className={OPTION_CLASS}>{PLAYSTYLE_META.story.label}</option>
          <option value="platinum" className={OPTION_CLASS}>{PLAYSTYLE_META.platinum.label}</option>
          <option value="100%" className={OPTION_CLASS}>{PLAYSTYLE_META['100%'].label}</option>
        </select>
      </label>
      <p id={descriptionId} className="text-xs leading-relaxed text-[var(--text-secondary)]">{PLAYSTYLE_META[playstyle].description}</p>
    </div>
  );
}
