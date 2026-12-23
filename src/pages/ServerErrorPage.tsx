import React from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Logo } from '../components/ui/Logo';

interface ServerErrorPageProps {
  message?: string;
  onRetry?: () => void;
}

export const ServerErrorPage: React.FC<ServerErrorPageProps> = ({
  message = 'Something went wrong while rendering this view.',
  onRetry = () => window.location.reload(),
}) => {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-white px-4 text-center text-neutral-950 dark:bg-neutral-950 dark:text-white">
      <Logo className="mb-8" />
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-50 text-orange-600">
        <AlertTriangle className="h-6 w-6" />
      </div>
      <span className="rounded-full bg-orange-50 px-4 py-1 text-xs font-bold uppercase tracking-wider text-orange-700">
        500 · Application Error
      </span>
      <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
        Unexpected error occurred
      </h1>
      <p className="mt-3 max-w-md text-sm text-neutral-500 dark:text-neutral-400">{message}</p>
      <Button variant="primary" size="md" onClick={onRetry} className="mt-8">
        <RotateCcw className="h-4 w-4" />
        Reload Workspace
      </Button>
    </div>
  );
};
