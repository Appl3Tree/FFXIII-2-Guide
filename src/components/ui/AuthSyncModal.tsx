import { useEffect, useState, type FormEvent } from 'react';
import { Cloud, Download, KeyRound, LogIn, LogOut, Mail, ShieldCheck, UserPlus } from 'lucide-react';
import { useGuideProgress } from '../../hooks/useGuideProgress';
import type { SyncStatus } from '../../types/guide';
import { ModalShell } from './ModalShell';

interface AuthSyncModalProps {
  open: boolean;
  onClose: () => void;
  onOpenBackup?: () => void;
}

function getFriendlySyncStatus(status: SyncStatus): string {
  switch (status) {
    case 'saved':
      return 'Synced';
    case 'saving':
      return 'Saving…';
    case 'loading-cloud':
      return 'Loading your save…';
    case 'conflict':
      return 'Choose which save to keep';
    case 'error':
      return "Couldn't sync — saved on this device";
    case 'local-only':
    case 'signed-out':
    default:
      return 'Saved on this device';
  }
}

const AUTH_TECH_ERROR_RE = /^Authentication error|firebase|firestore|cached local state|concurrent|reconcile/i;
const SYNC_TECH_ERROR_RE = /firebase|firestore|localstorage|cached local state|concurrent|reconcile|\([a-z0-9/_-]+\)\.?$/i;

function toFriendlyAuthError(err: unknown, fallback: string): string {
  const raw = err instanceof Error ? err.message : '';
  if (!raw) return fallback;
  if (/network/i.test(raw)) {
    return "Couldn't connect right now. Check your internet connection and try again.";
  }
  if (/quota/i.test(raw)) {
    return 'Your browser storage is full. Download a backup or free up space so changes can save.';
  }
  if (AUTH_TECH_ERROR_RE.test(raw)) {
    return fallback;
  }
  return raw;
}

function toFriendlySyncError(raw: string | null): string | null {
  if (!raw) return null;
  if (/quota/i.test(raw)) {
    return 'Your browser storage is full. Download a backup or free up space so changes can save.';
  }
  if (SYNC_TECH_ERROR_RE.test(raw)) {
    return "Couldn't sync right now — your progress is still saved on this device.";
  }
  return raw;
}

export function AuthSyncModal({ open, onClose, onOpenBackup }: AuthSyncModalProps) {
  const {
    user,
    firebaseEnabled,
    syncStatus,
    syncError,
    ensureAuthReady,
    signInEmail,
    signUpEmail,
    resetPassword,
    signInGoogle,
    signOut,
    retrySync,
    clearSyncError,
  } = useGuideProgress();

  const [mode, setMode] = useState<'signin' | 'signup' | 'reset'>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [localError, setLocalError] = useState<string | null>(null);

  useEffect(() => {
    if (!open || !firebaseEnabled) return;
    void ensureAuthReady().catch(() => {
      // Surface sign-in errors when the user actively submits credentials
    });
  }, [open, firebaseEnabled, ensureAuthReady]);

  useEffect(() => {
    if (!open || user) {
      setPassword('');
      setLocalError(null);
      setFeedback(null);
    }
    if (!open) setEmail('');
  }, [open, user]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLocalError(null);
    setFeedback(null);
    clearSyncError();
    if (!email.trim()) {
      setLocalError('Please enter your email address.');
      return;
    }
    if (mode !== 'reset' && password.length < 6) {
      setLocalError('Password must be at least 6 characters.');
      return;
    }
    setBusy(true);
    try {
      if (mode === 'signin') {
        await signInEmail(email, password);
        setPassword('');
        setEmail('');
        onClose();
      } else if (mode === 'signup') {
        await signUpEmail(email, password);
        setPassword('');
        setEmail('');
        onClose();
      } else {
        await resetPassword(email);
        setFeedback('If an account exists for that email, a reset link has been sent.');
      }
    } catch (err) {
      setLocalError(
        toFriendlyAuthError(err, "Couldn't sign in. Please check your details and try again."),
      );
    } finally {
      setBusy(false);
    }
  };

  const handleGoogle = async () => {
    setLocalError(null);
    setFeedback(null);
    clearSyncError();
    setBusy(true);
    try {
      await signInGoogle();
      onClose();
    } catch (err) {
      setLocalError(
        toFriendlyAuthError(err, "Couldn't sign in with Google. Please try again."),
      );
    } finally {
      setBusy(false);
    }
  };

  const handleSignOut = async () => {
    setLocalError(null);
    setBusy(true);
    try {
      await signOut();
      setEmail('');
      setPassword('');
      onClose();
    } catch (err) {
      setLocalError(
        toFriendlyAuthError(err, "Couldn't sign out right now. Please try again."),
      );
    } finally {
      setBusy(false);
    }
  };

  const activeError = localError ?? toFriendlySyncError(syncError);

  return (
    <ModalShell
      open={open}
      onClose={onClose}
      titleId="auth-sync-modal-title"
      title={firebaseEnabled ? 'Account & Sync' : 'Save & Sync'}
      subtitle={
        firebaseEnabled
          ? 'Sign in to keep your checklist and notes synced across your devices.'
          : 'Your checklist and personal notes save automatically on this device.'
      }
    >
      {!firebaseEnabled ? (
        <div className="space-y-4">
          <div className="space-y-1.5 rounded-[3px] border border-slate-200 bg-slate-50/80 p-4 text-sm dark:border-violet-300/18 dark:bg-crux-950/60">
            <p className="font-semibold text-slate-900 dark:text-violet-100">
              Your progress saves automatically in this browser
            </p>
            <p className="text-slate-700 dark:text-slate-300">
              Cloud sign-in isn&apos;t turned on for this site yet. Every Fragment, Paradox Ending,
              and note is stored right here on this device. To keep a copy or move your checklist to
              another device, download a backup file anytime.
            </p>
          </div>
          {activeError && (
            <p
              role="alert"
              className="rounded-[3px] border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-900 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-200"
            >
              {activeError}
            </p>
          )}
          {onOpenBackup && (
            <button
              type="button"
              onClick={onOpenBackup}
              className="flex h-11 w-full items-center justify-center gap-2 rounded-[3px] bg-violet-700 px-4 text-sm font-semibold text-white hover:bg-violet-800 dark:bg-violet-600 dark:hover:bg-violet-500"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Open Backup &amp; Restore
            </button>
          )}
        </div>
      ) : user ? (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-[3px] border border-slate-200 bg-slate-50/80 p-4 dark:border-violet-300/18 dark:bg-crux-950/60">
            <div className="flex min-w-0 items-center gap-3">
              <Cloud
                className="h-5 w-5 shrink-0 text-violet-700 dark:text-violet-400"
                aria-hidden="true"
              />
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-slate-900 dark:text-violet-100">
                  {user.email ?? user.displayName ?? 'Signed in'}
                </p>
                <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                  {getFriendlySyncStatus(syncStatus)}
                </p>
              </div>
            </div>
            <button
              type="button"
              disabled={busy}
              onClick={handleSignOut}
              className="inline-flex h-10 shrink-0 items-center gap-2 rounded-[3px] border border-slate-200 bg-white px-3.5 text-sm font-medium text-slate-700 transition hover:bg-slate-100 disabled:opacity-50 dark:border-violet-300/18 dark:bg-crux-900 dark:text-slate-200 dark:hover:bg-crux-800"
            >
              <LogOut className="h-4 w-4" aria-hidden="true" />
              Sign out
            </button>
          </div>
          {activeError && (
            <div
              role="alert"
              className="flex flex-wrap items-center justify-between gap-2 rounded-[3px] border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-900 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-200"
            >
              <span>{activeError}</span>
              <button
                type="button"
                disabled={busy}
                onClick={() => {
                  setBusy(true);
                  void retrySync().finally(() => setBusy(false));
                }}
                className="rounded-[3px] bg-violet-700 px-2.5 py-1 text-xs font-semibold text-white transition hover:bg-violet-800 disabled:opacity-50 dark:bg-violet-600 dark:hover:bg-violet-500"
              >
                {busy ? 'Trying again…' : 'Try again'}
              </button>
            </div>
          )}
          <p className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400">
            <ShieldCheck className="h-4 w-4 shrink-0 text-slate-400 dark:text-violet-400/80" aria-hidden="true" />
            Your saved progress is private to your account.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          <button
            type="button"
            disabled={busy}
            onClick={handleGoogle}
            className="flex h-11 w-full items-center justify-center gap-2 rounded-[3px] border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-900 transition hover:bg-slate-50 disabled:opacity-50 dark:border-violet-300/18 dark:bg-crux-800/80 dark:text-violet-100 dark:hover:bg-crux-800"
          >
            <LogIn className="h-4 w-4" aria-hidden="true" />
            Continue with Google
          </button>

          <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
            <span className="h-px flex-1 bg-slate-200 dark:bg-violet-300/18" />
            <span>or use email</span>
            <span className="h-px flex-1 bg-slate-200 dark:bg-violet-300/18" />
          </div>

          <div
            className="flex flex-wrap gap-1.5 rounded-[3px] bg-slate-100 p-1 dark:bg-crux-950/70"
            role="tablist"
            aria-label="Email sign-in options"
          >
            {(
              [
                { id: 'signin', label: 'Sign in', icon: LogIn },
                { id: 'signup', label: 'Create account', icon: UserPlus },
                { id: 'reset', label: 'Reset password', icon: KeyRound },
              ] as const
            ).map((tab, idx, arr) => {
              const Icon = tab.icon;
              const active = mode === tab.id;
              return (
                <button
                  key={tab.id}
                  id={`auth-tab-${tab.id}`}
                  type="button"
                  role="tab"
                  tabIndex={active ? 0 : -1}
                  aria-selected={active}
                  aria-controls="auth-tabpanel"
                  onKeyDown={(e) => {
                    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
                      e.preventDefault();
                      const nextIdx =
                        e.key === 'ArrowRight'
                          ? (idx + 1) % arr.length
                          : (idx - 1 + arr.length) % arr.length;
                      const nextTab = arr[nextIdx]!;
                      setMode(nextTab.id);
                      setPassword('');
                      setLocalError(null);
                      setFeedback(null);
                      document.getElementById(`auth-tab-${nextTab.id}`)?.focus();
                    }
                  }}
                  onClick={() => {
                    setMode(tab.id);
                    setPassword('');
                    setLocalError(null);
                    setFeedback(null);
                  }}
                  className={`flex flex-1 items-center justify-center gap-1.5 rounded-[2px] border px-2 py-2 text-xs font-semibold ${
                    active
                      ? 'border-violet-600/35 bg-white text-slate-900 shadow-sm dark:border-violet-300/40 dark:bg-crux-800 dark:text-violet-100'
                      : 'border-transparent text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-violet-100'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  {tab.label}
                </button>
              );
            })}
          </div>

          <form
            id="auth-tabpanel"
            role="tabpanel"
            aria-labelledby={`auth-tab-${mode}`}
            onSubmit={handleSubmit}
            className="space-y-3"
          >
            <div>
              <label
                htmlFor="auth-email"
                className="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300"
              >
                Email
              </label>
              <input
                id="auth-email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-11 w-full rounded-[3px] border border-[#7c7295] bg-slate-50/70 px-3 text-base text-slate-900 focus:border-violet-600 focus:bg-white dark:border-violet-300/55 dark:bg-crux-950/70 dark:text-slate-100 dark:focus:border-violet-400 dark:focus:bg-crux-950 sm:text-sm"
              />
            </div>
            {mode !== 'reset' && (
              <div>
                <label
                  htmlFor="auth-password"
                  className="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300"
                >
                  Password (at least 6 characters)
                </label>
                <input
                  id="auth-password"
                  type="password"
                  required
                  minLength={6}
                  autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="h-11 w-full rounded-[3px] border border-[#7c7295] bg-slate-50/70 px-3 text-base text-slate-900 focus:border-violet-600 focus:bg-white dark:border-violet-300/55 dark:bg-crux-950/70 dark:text-slate-100 dark:focus:border-violet-400 dark:focus:bg-crux-950 sm:text-sm"
                />
              </div>
            )}
            {activeError && (
              <p
                role="alert"
                className="rounded-[3px] border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-medium text-rose-900 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-200"
              >
                {activeError}
              </p>
            )}
            {feedback && (
              <p
                role="status"
                className="rounded-[3px] border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-medium text-emerald-900 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-200"
              >
                {feedback}
              </p>
            )}
            <button
              type="submit"
              disabled={busy}
              className="flex h-11 w-full items-center justify-center gap-2 rounded-[3px] bg-violet-700 px-4 text-sm font-semibold text-white transition hover:bg-violet-800 disabled:opacity-50 dark:bg-violet-600 dark:hover:bg-violet-500"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              {mode === 'signin'
                ? 'Sign in with Email'
                : mode === 'signup'
                  ? 'Create Account'
                  : 'Send Password Reset'}
            </button>
          </form>
        </div>
      )}
    </ModalShell>
  );
}
