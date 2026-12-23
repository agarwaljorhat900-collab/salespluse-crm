import React from 'react';
import { ServerErrorPage } from '../../pages/ServerErrorPage';

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, errorMessage: error.message || 'Unexpected application error' };
  }

  render() {
    if (this.state.hasError) {
      return (
        <ServerErrorPage
          message={this.state.errorMessage}
          onRetry={() => {
            this.setState({ hasError: false, errorMessage: '' });
            window.location.href = '/app';
          }}
        />
      );
    }
    return this.props.children;
  }
}
