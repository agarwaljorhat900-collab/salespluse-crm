import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: 'How fast can we start using SalesPulse CRM?',
    answer:
      'You can launch your workspace in under 60 seconds. Click "Get Instant Access", enter your team name, and you immediately land in a pre-populated CRM ready to customize.',
  },
  {
    question: 'Where is my demo data stored right now?',
    answer:
      'In Phase 1, all leads, pipeline updates, task reminders, and WhatsApp logs are stored locally in your browser via LocalStorage—so everything persists across refreshes with zero setup.',
  },
  {
    question: 'How does WhatsApp Automation work?',
    answer:
      'You can activate pre-built message templates triggered when a new lead arrives or after a call is logged, and send one-click follow-ups directly from your lead workspace.',
  },
  {
    question: 'Can my team customize deal stages and lead fields?',
    answer:
      'Yes. Leads can be filtered, sorted, assigned to team owners, and moved seamlessly across New Lead, Contacted, Qualified, Proposal Sent, and Won stages.',
  },
  {
    question: 'Is there any credit card or subscription required?',
    answer:
      'No. Phase 1 is completely open for instant access—no credit cards, no payment walls, and no complicated onboarding.',
  },
];

export const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="how-to-start" className="border-t border-neutral-100 bg-neutral-50/50 py-24 sm:py-28">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <span className="inline-block rounded-full bg-[#FEF8E2] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-neutral-900">
            How to Start &amp; FAQ
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-neutral-950 sm:text-5xl">
            Questions, answered clearly.
          </h2>
        </motion.div>

        {/* 3-Step Quick Start */}
        <div className="mt-12 grid gap-4 sm:grid-cols-3">
          {[
            { step: '01', title: 'Claim Workspace', desc: 'Enter your name & team in seconds.' },
            { step: '02', title: 'Add or Import Leads', desc: 'Organize deals in your pipeline.' },
            { step: '03', title: 'Automate Follow-ups', desc: 'Never miss a call or WhatsApp.' },
          ].map((item) => (
            <div
              key={item.step}
              className="rounded-2xl border border-neutral-200/80 bg-white p-5 text-left"
            >
              <span className="text-xs font-extrabold text-orange-500">{item.step}</span>
              <h3 className="mt-1.5 text-base font-bold text-neutral-950">{item.title}</h3>
              <p className="mt-1 text-xs text-neutral-500">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* Accordion */}
        <div className="mt-10 space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={faq.question}
                className="overflow-hidden rounded-2xl border border-neutral-200/80 bg-white transition-colors"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left cursor-pointer"
                >
                  <span className="text-base font-semibold text-neutral-950">{faq.question}</span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-neutral-400 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-neutral-950' : ''
                    }`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22 }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-neutral-100 px-6 py-4 text-sm leading-relaxed text-neutral-600">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
