import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Logo } from '../ui/Logo';
import { Button } from '../ui/Button';

interface FooterSectionProps {
  onGetAccess: () => void;
}

const CURRENT_YEAR = new Date().getFullYear();

export const FooterSection: React.FC<FooterSectionProps> = ({ onGetAccess }) => {
  return (
    <footer className="border-t border-neutral-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        {/* Final CTA Banner */}
        <div className="mb-16 flex flex-col items-start justify-between gap-6 rounded-[2rem] bg-[#F7D154] p-8 sm:flex-row sm:items-center sm:p-12">
          <div>
            <h3 className="text-2xl font-extrabold tracking-tight text-neutral-950 sm:text-3xl">
              Ready to stop losing deals?
            </h3>
            <p className="mt-2 max-w-lg text-sm font-medium text-neutral-800 sm:text-base">
              Launch your SalesPulse CRM workspace right now and organize every follow-up in one
              place.
            </p>
          </div>
          <Button variant="primary" size="lg" onClick={onGetAccess} className="shrink-0">
            Get Instant Access
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>

        <div className="flex flex-col items-start justify-between gap-8 border-t border-neutral-100 pt-10 sm:flex-row sm:items-center">
          <div>
            <Logo />
            <p className="mt-3 text-xs text-neutral-500">
              Built for modern sales teams that close with speed and clarity.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm font-medium text-neutral-600">
            <a href="#the-crm" className="hover:text-neutral-950">
              The CRM
            </a>
            <a href="#whats-inside" className="hover:text-neutral-950">
              What&apos;s Inside
            </a>
            <a href="#dashboard-preview" className="hover:text-neutral-950">
              Live Demo
            </a>
            <a href="#how-to-start" className="hover:text-neutral-950">
              How to Start
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-2 text-xs text-neutral-400 sm:flex-row sm:items-center">
          <span>© {CURRENT_YEAR} SalesPulse CRM. All rights reserved.</span>
          <span>Phase 1 Workspace · Local Demo Mode</span>
        </div>
      </div>
    </footer>
  );
};
