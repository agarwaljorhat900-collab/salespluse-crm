import React from 'react';
import { motion } from 'framer-motion';

const stats = [
  {
    value: '3.2x',
    label: 'Faster Follow-ups',
    detail: 'Reps respond to warm leads within minutes instead of days.',
  },
  {
    value: '42%',
    label: 'More Deals Closed',
    detail: 'Consistent task reminders keep every opportunity moving.',
  },
  {
    value: '98%',
    label: 'WhatsApp Open Rate',
    detail: 'Automated templates reach buyers where they actually reply.',
  },
  {
    value: '< 5m',
    label: 'Setup Time',
    detail: 'Import leads, set reminders, and start closing immediately.',
  },
];

export const StatisticsSection: React.FC = () => {
  return (
    <section className="bg-neutral-950 py-20 text-white sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div>
            <span className="inline-block rounded-full bg-[#F7D154]/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#F7D154]">
              Proven Impact
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
              Numbers that show up in your pipeline.
            </h2>
          </div>
          <p className="max-w-md text-sm text-neutral-400 sm:text-base">
            When every call, reminder, and WhatsApp touchpoint lives in one calm workspace, closing
            becomes predictable.
          </p>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="rounded-3xl border border-neutral-800 bg-neutral-900/70 p-7"
            >
              <div className="text-4xl font-extrabold tracking-tight text-[#F7D154] sm:text-5xl">
                {stat.value}
              </div>
              <div className="mt-3 text-base font-bold text-white">{stat.label}</div>
              <p className="mt-2 text-sm leading-relaxed text-neutral-400">{stat.detail}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
