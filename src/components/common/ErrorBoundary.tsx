import React from 'react';
import { ShieldAlert, RotateCcw } from 'lucide-react';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    let message = 'Something went wrong while loading this view.';
    try {
      const parsed = JSON.parse(error.message) as { error?: string };
      if (parsed && typeof parsed.error === 'string') {
        message = parsed.error.includes('permission') || parsed.error.includes('Permission')
          ? 'You do not have permission to perform this action.'
          : parsed.error;
      }
    } catch {
      if (error.message) message = error.message;
    }
    return { hasError: true, message };
  }

  componentDidCatch(error: Error) {
    console.error('Application error boundary caught:', error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#F7F4EE] text-[#0D0D0D] flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-white border border-black/10 rounded-lg p-8 shadow-sm text-center space-y-4">
            <ShieldAlert className="w-8 h-8 text-[#C8A35B] mx-auto" />
            <h1 className="font-editorial text-2xl font-bold text-[#004D3A]">
              Unable to Complete Request
            </h1>
            <p className="text-xs text-[#0D0D0D]/70 leading-relaxed">{this.state.message}</p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#004D3A] hover:bg-[#083628] text-white text-xs font-bold uppercase tracking-wider rounded transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reload Page</span>
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
