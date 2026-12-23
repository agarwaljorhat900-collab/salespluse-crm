import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, CheckCircle2, ShieldCheck } from 'lucide-react';
import { Logo } from '../ui/Logo';

interface AuthLayoutProps {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}

export const AuthLayout: React.FC<AuthLayoutProps> = ({ title, subtitle, children }) => {
  return (
    <div className="relative min-h-screen bg-white text-neutral-950 flex flex-col lg:flex-row">
      {/* Left Brand Panel (Desktop) */}
      <div className="relative hidden lg:flex lg:w-[44%] flex-col justify-between overflow-hidden border-r border-neutral-200/80 bg-neutral-50/70 p-12">
        <div className="bg-dot-grid pointer-events-none absolute inset-0 opacity-60" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-[#F7D154]/25 blur-3xl" />

        <div className="relative z-10 flex items-center justify-between">
          <Link to="/" className="focus:outline-none">
            <Logo />
          </Link>
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-600 transition hover:text-neutral-950"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to site
          </Link>
        </div>

        <div className="relative z-10 my-auto max-w-md">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#F7D154]/70 bg-[#FEF8E2] px-3.5 py-1 text-xs font-semibold text-neutral-900">
            <ShieldCheck className="h-3.5 w-3.5 text-orange-500" />
            Role-Based CRM Workspace
          </span>
          <h2 className="mt-5 text-4xl font-extrabold tracking-tight text-neutral-950 leading-[1.12]">
            Every follow-up tracked. Every deal accounted for.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-neutral-600">
            Sign in as an Admin, Sales Manager, or Sales Executive to manage leads, pipelines,
            task reminders, and WhatsApp automation.
          </p>

          <div className="mt-8 space-y-3">
            {[
              'Instant JWT-structured local session',
              'Role support for Admin, Manager & Executive',
              'Zero setup — pre-loaded demo workspace',
            ].map((item) => (
              <div key={item} className="flex items-center gap-2.5 text-sm font-medium text-neutral-700">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-orange-500" />
                {item}
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10 text-xs text-neutral-400">
          SalesPulse CRM · Phase 1 Local Authentication
        </div>
      </div>

      {/* Right Form Panel */}
      <div className="relative flex flex-1 flex-col justify-center px-4 py-10 sm:px-8 lg:px-14">
        <div className="mx-auto w-full max-w-md">
          <div className="mb-8 flex items-center justify-between lg:hidden">
            <Link to="/">
              <Logo />
            </Link>
            <Link
              to="/"
              className="inline-flex items-center gap-1 text-xs font-semibold text-neutral-600 hover:text-neutral-950"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Home
            </Link>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="rounded-3xl border border-neutral-200/80 bg-white p-6 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.08)] sm:p-8"
          >
            <div className="mb-6">
              <h1 className="text-2xl font-extrabold tracking-tight text-neutral-950 sm:text-3xl">
                {title}
              </h1>
              <p className="mt-1.5 text-sm text-neutral-500">{subtitle}</p>
            </div>

            {children}
          </motion.div>
        </div>
      </div>
    </div>
  );
};
