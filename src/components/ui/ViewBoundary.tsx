import { Component, type ReactNode } from 'react';

interface ViewBoundaryProps {
  children: ReactNode;
  onDismiss?: () => void;
  floating?: boolean;
}

export class ViewBoundary extends Component<ViewBoundaryProps, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <section
        role="alert"
        className={`crux-panel space-y-3 p-4 text-sm text-[var(--text-primary)]${
          this.props.floating ? ' fixed inset-x-4 bottom-4 z-50 mx-auto max-w-xl' : ''
        }`}
      >
        <p>
          {this.props.floating
            ? 'Could not open this window. Reload the guide and try again.'
            : 'Could not open this section. Reload the guide and try again.'}
        </p>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            className="min-h-11 rounded-[2px] border border-violet-800 bg-violet-700 px-3.5 font-display text-xs font-bold uppercase tracking-[0.05em] text-white hover:bg-violet-800 dark:border-cyan-400 dark:bg-cyan-400 dark:text-[#070614] dark:hover:bg-cyan-300"
            onClick={() => window.location.reload()}
          >
            Reload guide
          </button>
          {this.props.onDismiss && (
            <button
              type="button"
              className="min-h-11 rounded-[2px] border border-[var(--border-crux)] bg-[var(--bg-surface)] px-3.5 font-mono text-xs font-medium uppercase text-[var(--text-primary)] hover:bg-[var(--bg-surface-tint)]"
              onClick={this.props.onDismiss}
            >
              Dismiss
            </button>
          )}
        </div>
      </section>
    );
  }
}