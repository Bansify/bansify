import React from 'react';

interface State { error: Error | null }

/** A crashed route must show a message, never a blank screen. */
export class ErrorBoundary extends React.Component<{ children: React.ReactNode }, State> {
  state: State = { error: null };

  static getDerivedStateFromError(error: Error): State {
    return { error };
  }

  componentDidCatch(error: Error) {
    // eslint-disable-next-line no-console
    console.error('Bansify UI error:', error);
  }

  render() {
    if (!this.state.error) return this.props.children;
    return (
      <div className="min-h-screen grid place-items-center bg-[var(--bs-canvas)] p-6">
        <div className="max-w-md w-full rounded-[24px] bg-[var(--bs-subcard)] p-7 text-center">
          <h1 className="text-[20px] font-semibold text-[var(--bs-ink)]">Something went wrong</h1>
          <p className="mt-2 text-[14px] text-[var(--bs-muted)] leading-relaxed">
            {this.state.error.message || 'The page failed to render.'}
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-5 rounded-full bg-[var(--bs-brand)] hover:bg-[var(--bs-brand-hover)] px-6 py-2.5 text-[14px] font-semibold text-white cursor-pointer transition-colors"
          >
            Reload page
          </button>
        </div>
      </div>
    );
  }
}
