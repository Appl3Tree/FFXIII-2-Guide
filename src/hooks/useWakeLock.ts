import { useEffect, useState } from 'react';

export function useWakeLock() {
  const supported = typeof navigator !== 'undefined' && Boolean(navigator.wakeLock);
  const [enabled, setEnabled] = useState(false);
  const [status, setStatus] = useState<'pending' | 'active' | 'released' | 'error'>('pending');

  useEffect(() => {
    if (!enabled || !supported) return;
    let cancelled = false;
    let pending = false;
    let lock: WakeLockSentinel | undefined;

    const onRelease = (event: Event) => {
      if (lock !== event.currentTarget) return;
      lock = undefined;
      if (!cancelled) setStatus('released');
    };
    const acquire = async () => {
      if (pending || (lock && !lock.released) || document.visibilityState !== 'visible') return;
      setStatus('pending');
      pending = true;
      try {
        const acquired = await navigator.wakeLock?.request('screen');
        if (!acquired) return;
        if (cancelled || document.visibilityState !== 'visible') {
          await acquired.release();
          if (!cancelled) setStatus('released');
        } else if (!acquired.released) {
          lock = acquired;
          lock.addEventListener('release', onRelease, { once: true });
          setStatus('active');
        } else {
          setStatus('released');
        }
      } catch {
        if (!cancelled) setStatus('error');
      } finally {
        pending = false;
      }
    };
    const onVisibility = () => {
      if (document.visibilityState === 'visible') void acquire();
    };

    document.addEventListener('visibilitychange', onVisibility);
    void acquire();
    return () => {
      cancelled = true;
      document.removeEventListener('visibilitychange', onVisibility);
      lock?.removeEventListener('release', onRelease);
      if (lock && !lock.released) void lock.release().catch(() => undefined);
    };
  }, [enabled, supported]);

  return { enabled, setEnabled, supported, status: enabled ? status : 'off' };
}
