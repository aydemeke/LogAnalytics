/**
 * Class-based Error Boundary — required by React (hooks can't catch render errors).
 * Wraps the entire app so a crash in one widget doesn't unmount everything.
 * The "Try again" button resets state, triggering a re-render of children.
 */
import { Component } from 'react';

export class ErrorBoundary extends Component {
  state = { error: null, errorInfo: null };

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error, errorInfo) {
    this.setState({ errorInfo });
    // Wire up your error reporting service (Sentry, Datadog, etc.) here.
    console.error('[ErrorBoundary]', error, errorInfo);
  }

  handleReset = () => this.setState({ error: null, errorInfo: null });

  render() {
    if (this.state.error) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-slate-950 p-8">
          <div className="max-w-md rounded-xl border border-red-800 bg-red-950/40 p-8 text-center shadow-2xl">
            <div className="mb-4 text-4xl">⚠</div>
            <h1 className="text-lg font-bold text-red-200">Something went wrong</h1>
            <p className="mt-2 text-sm text-red-400">
              {this.state.error?.message ?? 'An unexpected render error occurred.'}
            </p>
            <button
              onClick={this.handleReset}
              className="mt-6 rounded-lg bg-red-700 px-5 py-2 text-sm font-semibold text-white hover:bg-red-600 transition"
            >
              Try again
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
