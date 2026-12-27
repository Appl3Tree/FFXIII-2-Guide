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
        className={`crux-panel space-y-3 rounded-xl p-4 text-sm text-slate-800 dark:text-slate-200${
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
            className="min-h-11 rounded-lg bg-violet-700 px-3.5 text-sm font-semibold text-white hover:bg-violet-800 dark:bg-violet-600 dark:hover:bg-violet-500"
            onClick={() => window.location.reload()}
          >
            Reload guide
          </button>
          {this.props.onDismiss && (
            <button
              type="button"
              className="min-h-11 rounded-lg border border-[#7c7295] bg-white px-3.5 text-sm font-semibold text-slate-900 hover:bg-violet-50/70 dark:border-violet-300/35 dark:bg-crux-800 dark:text-violet-100 dark:hover:bg-crux-700"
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