import React from 'react';

interface ErrorBoundaryProps {
  children: React.ReactNode;
  sectionName?: string;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  override componentDidCatch(error: Error, info: React.ErrorInfo): void {
    console.error(`[ErrorBoundary${this.props.sectionName ? `:${this.props.sectionName}` : ''}]`, error, info);
  }

  private handleReset = () => {
    this.setState({ hasError: false });
  };

  override render(): React.ReactNode {
    if (this.state.hasError) {
      return (
        <div
          role="alert"
          className="my-6 mx-auto max-w-2xl rounded-2xl border border-border bg-card p-6 text-center text-card-foreground"
        >
          <p className="text-sm font-medium">
            {this.props.sectionName
              ? `Failed to render ${this.props.sectionName}.`
              : 'Something went wrong in this section.'}
          </p>
          <button
            type="button"
            onClick={this.handleReset}
            className="mt-3 h-8 px-4 rounded-full bg-primary text-primary-foreground text-xs font-medium cursor-pointer hover:opacity-85 transition-opacity"
          >
            Try again
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
