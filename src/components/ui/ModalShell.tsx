import { useLayoutEffect, useRef, type ReactNode } from 'react';
import { X } from 'lucide-react';

interface ModalShellProps {
  open: boolean;
  onClose?: () => void;
  titleId: string;
  title: string;
  subtitle?: string;
  dismissible?: boolean;
  maxWidthClass?: string;
  children: ReactNode;
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), summary, [tabindex]';

function focusableItems(dialog: HTMLElement | null) {
  return Array.from(dialog?.querySelectorAll<HTMLElement | SVGElement>(FOCUSABLE_SELECTOR) ?? [])
    .filter((item) => item.tabIndex >= 0 && item.getClientRects().length > 0 && !item.closest('[inert]'));
}

export function ModalShell({
  open,
  onClose,
  titleId,
  title,
  subtitle,
  dismissible = true,
  maxWidthClass = 'max-w-xl',
  children,
}: ModalShellProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const onCloseRef = useRef(onClose);
  const dismissibleRef = useRef(dismissible);

  onCloseRef.current = onClose;
  dismissibleRef.current = dismissible;

  useLayoutEffect(() => {
    if (!open) return;
    const previous = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const dialog = dialogRef.current;
    const initial = dialog?.querySelector<HTMLElement>('[data-dialog-initial-focus]') ?? focusableItems(dialog)[0] ?? dialog;
    initial?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.isComposing || e.keyCode === 229) return;
      if (e.key === 'Escape' && dismissibleRef.current && onCloseRef.current) {
        e.preventDefault();
        onCloseRef.current();
        return;
      }
      if (e.key === 'Tab' && dialog) {
        const items = focusableItems(dialog);
        if (items.length === 0) {
          e.preventDefault();
          dialog.focus();
          return;
        }
        const first = items[0]!;
        const last = items[items.length - 1]!;
        const active = document.activeElement;
        if (!dialog.contains(active) || active === dialog) {
          e.preventDefault();
          (e.shiftKey ? last : first).focus();
        } else if (e.shiftKey && active === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && active === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
      if ((previous instanceof HTMLElement || previous instanceof SVGElement) && previous.isConnected && !previous.closest('[role="dialog"]')) {
        previous.focus({ preventScroll: true });
      } else {
        document.getElementById('main-content')?.focus({ preventScroll: true });
      }
    };
  }, [open]);

  if (!open) return null;
  const descId = subtitle ? `${titleId}-desc` : undefined;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-crux-950/75 p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget && dismissible && onClose) onClose();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descId}
        tabIndex={-1}
        className={`crux-frame relative flex max-h-[90vh] w-full flex-col overflow-hidden rounded-[3px] bg-[var(--bg-surface-strong)] shadow-2xl ${maxWidthClass}`}
      >
        <div
          aria-hidden="true"
          className="h-[2px] w-full shrink-0 bg-gradient-to-r from-[var(--accent-gold)] via-[var(--accent-violet)] to-[var(--accent-magenta)]"
        />
        <div className="flex items-start justify-between gap-4 border-b border-[#ddd6eb] px-5 py-4 dark:border-violet-300/18">
          <div>
            <h2
              id={titleId}
              className="font-display text-xl font-bold tracking-tight text-slate-950 dark:text-violet-50"
            >
              {title}
            </h2>
            {subtitle && (
              <p id={descId} className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                {subtitle}
              </p>
            )}
          </div>
          {dismissible && onClose && (
            <button
              type="button"
              onClick={onClose}
              aria-label={`Close ${title}`}
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[3px] border border-transparent text-slate-500 transition hover:border-[#ddd6eb] hover:bg-violet-50 hover:text-slate-950 dark:text-slate-400 dark:hover:border-violet-300/25 dark:hover:bg-crux-800 dark:hover:text-violet-100"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          )}
        </div>
        <div className="overflow-y-auto px-5 py-4">{children}</div>
      </div>
    </div>
  );
}
