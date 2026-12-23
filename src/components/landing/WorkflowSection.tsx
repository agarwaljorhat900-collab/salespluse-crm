import React from 'react';
import { motion } from 'framer-motion';
import { BellRing, Kanban, MessageSquareMore, Users } from 'lucide-react';
import { Card } from '../ui/Card';

const workflows = [
  {
    title: 'Lead Management',
    description:
      'Capture every inquiry in one searchable hub with deal value, source, owner, and instant conversation history.',
    icon: Users,
    accent: 'bg-[#FEF8E2] text-neutral-950',
    highlights: ['Instant lead capture', 'Owner assignment', 'Custom filters'],
  },
  {
    title: 'Pipeline',
    description:
      'Visual deal stages from New Lead to Won. Spot bottlenecks early and move deals forward in a single click.',
    icon: Kanban,
    accent: 'bg-orange-50 text-orange-600',
    highlights: ['5 clear deal stages', 'Live stage totals', 'Zero spreadsheet mess'],
  },
  {
    title: 'Task Reminder',
    description:
      'Time-stamped call, email, and meeting reminders so every rep knows exactly who to contact next.',
    icon: BellRing,
    accent: 'bg-neutral-950 text-[#F7D154]',
    highlights: ['Priority levels', 'Today queue', 'One-click completion'],
  },
  {
    title: 'WhatsApp Automation',
    description:
      'Trigger personalized WhatsApp follow-ups automatically after calls or new signups and track delivery status.',
    icon: MessageSquareMore,
    accent: 'bg-emerald-50 text-emerald-600',
    highlights: ['Smart templates', 'Trigger rules', 'Delivery & reply logs'],
  },
];

export const WorkflowSection: React.FC = () => {
  return (
    <section id="whats-inside" className="bg-white py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl"
        >
          <span className="inline-block rounded-full bg-orange-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-orange-600">
            What&apos;s Inside
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-neutral-950 sm:text-5xl">
            Everything your sales workflow needs, nothing it doesn&apos;t.
          </h2>
          <p className="mt-4 text-base text-neutral-600 sm:text-lg">
            Four focused modules designed to turn first hellos into signed deals.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {workflows.map((wf, idx) => {
            const Icon = wf.icon;
            return (
              <motion.div
                key={wf.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
              >
                <Card hover className="flex h-full flex-col justify-between p-7">
                  <div>
                    <div
                      className={`mb-6 flex h-12 w-12 items-center justify-center rounded-2xl ${wf.accent}`}
                    >
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="text-xl font-bold text-neutral-950">{wf.title}</h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-neutral-600">
                      {wf.description}
                    </p>
                  </div>

                  <ul className="mt-6 space-y-2 border-t border-neutral-100 pt-5">
                    {wf.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex items-center gap-2 text-xs font-medium text-neutral-700"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-[#F7D154]" />
                        {h}
                      </li>
                    ))}
                  </ul>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
