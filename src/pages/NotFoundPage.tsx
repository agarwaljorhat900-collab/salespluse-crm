import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Home } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Logo } from '../components/ui/Logo';

export const NotFoundPage: React.FC = () => {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-white px-4 text-center text-neutral-950 dark:bg-neutral-950 dark:text-white">
      <Logo className="mb-8" />
      <span className="rounded-full bg-[#FEF8E2] px-4 py-1 text-xs font-bold uppercase tracking-wider text-neutral-900">
        Error 404
      </span>
      <h1 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">
        Page not found
      </h1>
      <p className="mt-3 max-w-md text-sm text-neutral-500 dark:text-neutral-400">
        The page you are looking for does not exist or has been moved.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link to="/">
          <Button variant="outline" size="md">
            <Home className="h-4 w-4" />
            Landing Page
          </Button>
        </Link>
        <Link to="/app">
          <Button variant="primary" size="md">
            <ArrowLeft className="h-4 w-4" />
            Go to Dashboard
          </Button>
        </Link>
      </div>
    </div>
  );
};
