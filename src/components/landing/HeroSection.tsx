import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  CalendarClock,
  CheckCircle2,
  MessageCircle,
  PhoneCall,
  Play,
  UserCheck,
} from 'lucide-react';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';

interface HeroSectionProps {
  onGetAccess: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onGetAccess }) => {
  return (
    <section className="relative overflow-hidden bg-white pt-14 pb-24 sm:pt-20 sm:pb-32">
      {/* Subtle background dot grid & soft yellow glow */}
      <div className="bg-dot-grid pointer-events-none absolute inset-0 opacity-45" />
      <div className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-[#F7D154]/20 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
            className="lg:col-span-6"
          >
            <Badge variant="yellow" className="mb-6">
              <span className="h-2 w-2 rounded-full bg-orange-500" />
              Built for fast-moving sales teams
            </Badge>

            <h1 className="text-4xl font-extrabold tracking-tight text-neutral-950 sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
              Stop losing deals to{' '}
              <span className="relative inline-block">
                <span className="relative z-10">forgotten follow-ups.</span>
                <span className="absolute bottom-1 left-0 z-0 h-3.5 w-full rounded-sm bg-[#F7D154]/70" />
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-relaxed text-neutral-600 sm:text-xl">
              The CRM built for businesses that want to close more deals, automate follow-ups and
              organize customer relationships.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Button variant="primary" size="lg" onClick={onGetAccess}>
                Get Instant Access
                <ArrowRight className="h-4 w-4" />
              </Button>
              <a href="#dashboard-preview">
                <Button variant="outline" size="lg">
                  <Play className="h-4 w-4 fill-neutral-900 text-neutral-900" />
                  See Demo
                </Button>
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-neutral-500">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-orange-500" />
                Ready in 60 seconds
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-orange-500" />
                WhatsApp &amp; Call tracking
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-orange-500" />
                Zero clutter
              </span>
            </div>
          </motion.div>

          {/* Right Column: Animated CRM Mockup + 4 Floating Cards */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.15, ease: 'easeOut' }}
            className="relative lg:col-span-6"
          >
            <div className="relative mx-auto max-w-lg lg:max-w-none">
              {/* Main CRM Window Mockup */}
              <div className="rounded-3xl border border-neutral-200 bg-white p-5 shadow-[0_24px_70px_-15px_rgba(0,0,0,0.12)] sm:p-6">
                {/* Window Header */}
                <div className="mb-5 flex items-center justify-between border-b border-neutral-100 pb-4">
                  <div className="flex items-center gap-2">
                    <span className="h-3 w-3 rounded-full bg-neutral-200" />
                    <span className="h-3 w-3 rounded-full bg-neutral-200" />
                    <span className="h-3 w-3 rounded-full bg-[#F7D154]" />
                    <span className="ml-2 text-xs font-semibold text-neutral-500">
                      SalesPulse — Active Pipeline
                    </span>
                  </div>
                  <span className="rounded-full bg-orange-50 px-2.5 py-1 text-[11px] font-semibold text-orange-600">
                    Live Sync
                  </span>
                </div>

                {/* Mini Pipeline Rows */}
                <div className="space-y-3">
                  {[
                    {
                      name: 'Aarav Mehta',
                      company: 'KiteFlow Logistics',
                      stage: 'Proposal Sent',
                      value: '$14,500',
                      dot: 'bg-orange-500',
                    },
                    {
                      name: 'Elena Rostova',
                      company: 'Northstar Studio',
                      stage: 'Qualified',
                      value: '$8,200',
                      dot: 'bg-[#F7D154]',
                    },
                    {
                      name: 'Marcus Vance',
                      company: 'Apex Hardware',
                      stage: 'Contacted',
                      value: '$22,000',
                      dot: 'bg-neutral-900',
                    },
                  ].map((row, idx) => (
                    <motion.div
                      key={row.name}
                      initial={{ opacity: 0, x: 16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.35 + idx * 0.12 }}
                      className="flex items-center justify-between rounded-2xl border border-neutral-100 bg-neutral-50/70 px-4 py-3"
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-xs font-bold text-neutral-900 shadow-xs">
                          {row.name
                            .split(' ')
                            .map((n) => n[0])
                            .join('')}
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-neutral-950">{row.name}</p>
                          <p className="text-xs text-neutral-500">{row.company}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-bold text-neutral-950">{row.value}</p>
                        <div className="mt-0.5 inline-flex items-center gap-1.5 text-[11px] font-medium text-neutral-600">
                          <span className={`h-1.5 w-1.5 rounded-full ${row.dot}`} />
                          {row.stage}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Progress Bar inside Mockup */}
                <div className="mt-5 rounded-2xl bg-neutral-950 p-4 text-white">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-neutral-400">Monthly Close Target</span>
                    <span className="font-semibold text-[#F7D154]">78% Reached</span>
                  </div>
                  <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-neutral-800">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: '78%' }}
                      transition={{ duration: 1, delay: 0.5, ease: 'easeOut' }}
                      className="h-full rounded-full bg-gradient-to-r from-[#F7D154] to-orange-500"
                    />
                  </div>
                </div>
              </div>

              {/* Floating Card 1: Upcoming Follow-up */}
              <motion.div
                animate={{ y: [0, -7, 0] }}
                transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
                className="mt-4 flex items-center gap-3 rounded-2xl border border-neutral-200 bg-white p-3.5 shadow-lg sm:absolute sm:-left-8 sm:-top-6 sm:mt-0 sm:w-60"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FEF8E2] text-neutral-900">
                  <CalendarClock className="h-5 w-5 text-orange-500" />
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-neutral-400">
                    Upcoming Follow-up
                  </p>
                  <p className="text-xs font-bold text-neutral-950">Aarav Mehta · 4:00 PM</p>
                </div>
              </motion.div>

              {/* Floating Card 2: Today's Calls */}
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
                className="mt-3 flex items-center gap-3 rounded-2xl border border-neutral-200 bg-white p-3.5 shadow-lg sm:absolute sm:-right-5 sm:top-10 sm:mt-0 sm:w-52"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-neutral-950 text-white">
                  <PhoneCall className="h-4 w-4 text-[#F7D154]" />
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-neutral-400">
                    Today&apos;s Calls
                  </p>
                  <p className="text-xs font-bold text-neutral-950">14 Completed · 3 Left</p>
                </div>
              </motion.div>

              {/* Floating Card 3: WhatsApp Sent */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
                className="mt-3 flex items-center gap-3 rounded-2xl border border-neutral-200 bg-white p-3.5 shadow-lg sm:absolute sm:-left-6 sm:-bottom-6 sm:mt-0 sm:w-56"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                  <MessageCircle className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-neutral-400">
                    WhatsApp Sent
                  </p>
                  <p className="text-xs font-bold text-neutral-950">Proposal deck delivered ✓</p>
                </div>
              </motion.div>

              {/* Floating Card 4: Lead Assigned */}
              <motion.div
                animate={{ y: [0, 7, 0] }}
                transition={{ duration: 5.1, repeat: Infinity, ease: 'easeInOut', delay: 1.1 }}
                className="mt-3 flex items-center gap-3 rounded-2xl border border-neutral-200 bg-white p-3.5 shadow-lg sm:absolute sm:-right-4 sm:-bottom-8 sm:mt-0 sm:w-56"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-orange-600">
                  <UserCheck className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-neutral-400">
                    Lead Assigned
                  </p>
                  <p className="text-xs font-bold text-neutral-950">Priya Nair → Ananya R.</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
