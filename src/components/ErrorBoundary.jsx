import { Component } from 'react';
import { RotateCcw, AlertTriangle } from 'lucide-react';

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch() {
    // Error captured cleanly by boundary fallback UI
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-mv-cream flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-white border border-mv-border rounded-2xl p-8 text-center shadow-card">
            <div className="w-12 h-12 rounded-xl bg-mv-amberSoft text-mv-amber flex items-center justify-center mx-auto mb-4">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <h1 className="text-xl font-bold text-mv-tealDeep mb-2">
              Something paused the lab
            </h1>
            <p className="text-sm text-mv-slate mb-6">
              Your saved exploration progress is safe. Reload the workspace to continue exploring.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-mv-emerald text-white text-sm font-semibold hover:bg-mv-emeraldDark transition"
            >
              <RotateCcw className="w-4 h-4" />
              Reload MedhaLab
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
