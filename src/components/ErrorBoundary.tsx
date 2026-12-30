import React from 'react';

interface ErrorBoundaryProps {
  children: React.ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = {
      hasError: false,
      message: '',
    };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    let displayMessage = error?.message || 'An unexpected error occurred.';
    try {
      const parsed = JSON.parse(displayMessage) as { error?: string; operationType?: string; path?: string };
      if (parsed && typeof parsed.error === 'string') {
        displayMessage = parsed.error;
      }
    } catch {
      // Plain text error
    }
    return {
      hasError: true,
      message: displayMessage,
    };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    console.error('Application ErrorBoundary caught:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-[#121417] px-6 py-12 text-[#f4f5f6]">
          <div className="w-full max-w-md rounded-2xl border border-[#2f343b] bg-[#1a1d21] p-6 shadow-2xl">
            <p className="font-mono-tc text-[11px] uppercase tracking-[0.2em] text-[#ba956e]">
              Runtime Notice
            </p>
            <h1 className="mt-2 font-display text-2xl font-bold text-white">
              Something went wrong
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[#9da5b1]">
              {this.state.message}
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-5 inline-flex min-h-[40px] items-center justify-center rounded-lg bg-[#ba956e] px-5 py-2 text-xs font-semibold text-[#121417] transition-colors hover:bg-[#cca982]"
            >
              Reload Studio
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
