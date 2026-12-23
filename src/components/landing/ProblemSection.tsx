import React from 'react';
import { motion } from 'framer-motion';
import { BellOff, PhoneMissed, TrendingDown } from 'lucide-react';
import { Card } from '../ui/Card';

const problems = [
  {
    title: 'Dialing Blind',
    description:
      'Jumping onto calls without seeing past notes, WhatsApp replies, or deal context wastes the first five minutes and kills momentum.',
    icon: PhoneMissed,
    tag: 'Zero Context',
  },
  {
    title: 'Missed Follow-ups',
    description:
      'Sticky notes, scattered spreadsheets, and buried inbox threads mean warm prospects quietly go cold before you circle back.',
    icon: BellOff,
    tag: 'Silent Churn',
  },
  {
    title: 'Lost Deals',
    description:
      'When nobody owns the next step, high-intent buyers pick the competitor who simply followed up on time.',
    icon: TrendingDown,
    tag: 'Revenue Leak',
  },
];

export const ProblemSection: React.FC = () => {
  return (
    <section id="the-crm" className="border-t border-neutral-100 bg-neutral-50/60 py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="inline-block rounded-full bg-[#FEF8E2] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-neutral-900">
            The Problem
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-neutral-950 sm:text-5xl">
            Good conversations shouldn&apos;t disappear after &ldquo;Hello.&rdquo;
          </h2>
          <p className="mt-4 text-base text-neutral-600 sm:text-lg">
            Most teams don&apos;t have a lead problem—they have a follow-up visibility problem.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {problems.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.1 }}
              >
                <Card hover className="h-full p-8">
                  <div className="mb-6 flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-50 text-orange-600">
                      <Icon className="h-6 w-6" />
                    </div>
                    <span className="rounded-full bg-neutral-100 px-3 py-1 text-xs font-medium text-neutral-600">
                      {item.tag}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-neutral-950">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-neutral-600">
                    {item.description}
                  </p>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
