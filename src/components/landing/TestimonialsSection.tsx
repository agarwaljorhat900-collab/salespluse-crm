import React from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { Card } from '../ui/Card';

const testimonials = [
  {
    quote:
      'Before SalesPulse, half our inbound leads waited 48 hours for a callback. Now WhatsApp automation greets them in 30 seconds and our close rate jumped noticeably.',
    name: 'Vikram Deshmukh',
    role: 'Founder, KiteFlow Logistics',
    initials: 'VD',
  },
  {
    quote:
      'Finally a CRM that feels as clean as Notion and as fast as Linear. My team actually opens it every morning because there is zero bloat.',
    name: 'Claire Bennett',
    role: 'Head of Sales, Northstar Studio',
    initials: 'CB',
  },
  {
    quote:
      'The daily task reminder queue alone paid for the switch in week one. We stopped losing warm proposals to forgotten follow-ups.',
    name: 'Rohan Kulkarni',
    role: 'Sales Lead, Apex Hardware',
    initials: 'RK',
  },
];

export const TestimonialsSection: React.FC = () => {
  return (
    <section className="bg-white py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-block rounded-full bg-orange-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-orange-600">
            Testimonials
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-neutral-950 sm:text-5xl">
            Loved by teams who hate messy spreadsheets.
          </h2>
        </motion.div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {testimonials.map((t, idx) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.1 }}
            >
              <Card hover className="flex h-full flex-col justify-between p-8">
                <div>
                  <div className="mb-5 flex gap-1 text-[#F7D154]">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-[#F7D154] text-[#F7D154]" />
                    ))}
                  </div>
                  <p className="text-sm leading-relaxed text-neutral-700 sm:text-base">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-8 flex items-center gap-3 border-t border-neutral-100 pt-5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-neutral-950 text-xs font-bold text-[#F7D154]">
                    {t.initials}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-neutral-950">{t.name}</p>
                    <p className="text-xs text-neutral-500">{t.role}</p>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
