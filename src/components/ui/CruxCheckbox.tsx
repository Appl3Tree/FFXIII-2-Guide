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
    'border-violet-700 dark:border-violet-400/85 peer-checked:border-violet-700 dark:peer-checked:border-violet-400 peer-checked:bg-violet-700 dark:peer-checked:bg-violet-500 text-white',
  gold: 'border-amber-700 dark:border-amber-400/85 peer-checked:border-amber-700 dark:peer-checked:border-amber-400 peer-checked:bg-amber-600 dark:peer-checked:bg-amber-400 text-white dark:text-[#070614]',
  magenta:
    'border-fuchsia-700 dark:border-fuchsia-400/85 peer-checked:border-fuchsia-700 dark:peer-checked:border-fuchsia-400 peer-checked:bg-fuchsia-700 dark:peer-checked:bg-fuchsia-500 text-white',
  cyan: 'border-sky-700 dark:border-cyan-400/85 peer-checked:border-sky-700 dark:peer-checked:border-cyan-400 peer-checked:bg-sky-700 dark:peer-checked:bg-cyan-400 text-white dark:text-[#070614]',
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
      className="relative inline-flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-[2px] hover:bg-violet-600/10 dark:hover:bg-cyan-400/10"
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
        className={`crux-checkbox-box flex h-5 w-5 items-center justify-center rounded-[2px] border-2 bg-white dark:bg-crux-950 peer-focus-visible:ring-2 peer-focus-visible:ring-violet-700 dark:peer-focus-visible:ring-cyan-400 peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-white dark:peer-focus-visible:ring-offset-crux-950 ${ACCENTS[accent]}`}
      >
        {checked && <Check className="h-3.5 w-3.5 stroke-[3]" />}
      </span>
    </label>
  );
}
