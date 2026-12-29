import { useEffect, useId, useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';

interface SpoilerTextProps {
  safe: string;
  real: string;
  spoilerSafe: boolean;
  isSpoiler?: boolean;
  className?: string;
}

export function SpoilerText({
  safe,
  real,
  spoilerSafe,
  isSpoiler = true,
  className = '',
}: SpoilerTextProps) {
  const [revealed, setRevealed] = useState(false);
  const contentId = useId();

  useEffect(() => {
    setRevealed(false);
  }, [safe, real, spoilerSafe]);

  if (!isSpoiler || !spoilerSafe || safe === real) {
    return <span className={className}>{real}</span>;
  }

  return (
    <span className={className || undefined}>
      <span
        id={contentId}
        className={revealed ? 'rounded bg-violet-500/10 px-1.5 py-0.5 dark:bg-violet-400/15' : undefined}
      >
        {revealed ? real : safe}
      </span>
      <button
        type="button"
        onClick={(event) => {
          event.stopPropagation();
          setRevealed((value) => !value);
        }}
        className="crux-inline-btn ml-1.5 inline-flex min-h-8 min-w-8 shrink-0 items-center justify-center gap-1 rounded-[2px] border border-[var(--border-crux)] bg-[var(--bg-surface-tint)] px-2 py-0.5 align-middle font-mono text-[11px] font-medium not-italic tracking-normal text-[var(--text-primary)] hover:border-fuchsia-600 hover:bg-violet-100/80 dark:hover:border-cyan-400 dark:hover:bg-crux-700"
        aria-label={revealed ? 'Hide spoiler' : 'Show spoiler'}
        aria-expanded={revealed}
        aria-controls={contentId}
        title={revealed ? 'Hide spoiler' : 'Show spoiler'}
      >
        {revealed ? (
          <>
            <EyeOff className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Hide</span>
          </>
        ) : (
          <>
            <Eye className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Show</span>
          </>
        )}
      </button>
      <span role="status" className="sr-only">
        {revealed ? `Spoiler shown: ${real}` : ''}
      </span>
    </span>
  );
}
