import React from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Portfolio ErrorBoundary caught an error:', error, errorInfo);
    this.setState({ errorInfo });
  }

  handleReload = () => {
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#0B0B0E] text-[#F8F8F8] flex items-center justify-center p-6">
          <div className="max-w-lg w-full bg-[#1E1E24] border border-[#2A2A34] rounded-3xl p-8 shadow-2xl text-center space-y-6">
            <div className="w-16 h-16 mx-auto rounded-2xl bg-[#8B1E2D]/20 border border-[#8B1E2D]/40 flex items-center justify-center text-[#E8DCC6]">
              <AlertTriangle className="w-8 h-8" />
            </div>
            <div>
              <h2 className="text-2xl font-extrabold text-[#F8F8F8] tracking-tight">
                Something went wrong
              </h2>
              <p className="mt-2 text-sm text-[#A0A0A8]">
                An unexpected interface issue occurred. You can reload the page or return to the top.
              </p>
            </div>
            {this.state.error && (
              <div className="bg-[#0B0B0E] border border-[#2A2A34] rounded-xl p-3 text-left overflow-auto max-h-40">
                <code className="text-xs font-mono text-[#E8DCC6] block whitespace-pre-wrap">
                  {this.state.error.toString()}
                </code>
              </div>
            )}
            <button
              onClick={this.handleReload}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#D72638] to-[#8B1E2D] text-white text-sm font-bold shadow-lg hover:brightness-110 active:scale-95 transition-all"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Reload Application</span>
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
