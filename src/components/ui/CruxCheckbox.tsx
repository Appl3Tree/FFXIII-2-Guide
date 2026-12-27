import { Check } from 'lucide-react';

interface CruxCheckboxProps {
  id: string;
  checked: boolean;
  onChange: () => void;
  ariaLabel: string;
  describedBy?: string;
  accent?: 'violet' | 'gold' | 'magenta' | 'cyan';
}

const ACCENTS: Record<'violet' | 'gold' | 'magenta' | 'cyan', string> = {
  violet:
    'border-violet-700 dark:border-violet-400/80 peer-checked:border-violet-700 dark:peer-checked:border-violet-500 peer-checked:bg-violet-600 text-white',
  gold: 'border-amber-700 dark:border-amber-400/80 peer-checked:border-amber-700 dark:peer-checked:border-amber-500 peer-checked:bg-amber-500 text-slate-950',
  magenta:
    'border-fuchsia-700 dark:border-fuchsia-400/80 peer-checked:border-fuchsia-700 dark:peer-checked:border-fuchsia-500 peer-checked:bg-fuchsia-600 text-white',
  cyan: 'border-sky-700 dark:border-sky-400/80 peer-checked:border-sky-700 dark:peer-checked:border-sky-500 peer-checked:bg-sky-500 text-slate-950',
};

export function CruxCheckbox({
  id,
  checked,
  onChange,
  ariaLabel,
  describedBy,
  accent = 'violet',
}: CruxCheckboxProps) {
  return (
    <label
      htmlFor={id}
      className="relative inline-flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-lg hover:bg-violet-500/8 dark:hover:bg-violet-400/10"
    >
      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={onChange}
        aria-label={ariaLabel}
        aria-describedby={describedBy}
        className="peer sr-only"
      />
      <span
        aria-hidden="true"
        className={`crux-checkbox-box flex h-5 w-5 items-center justify-center rounded border-2 bg-white dark:bg-crux-950 peer-focus-visible:ring-2 peer-focus-visible:ring-violet-700 dark:peer-focus-visible:ring-violet-400 peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-white dark:peer-focus-visible:ring-offset-crux-950 ${ACCENTS[accent]}`}
      >
        {checked && <Check className="h-3.5 w-3.5 stroke-[3]" />}
      </span>
    </label>
  );
}
