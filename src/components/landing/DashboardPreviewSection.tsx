import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { ArrowUpRight, CheckCircle2, MessageCircle, PhoneCall } from 'lucide-react';
import { useCrmStore } from '../../store/useCrmStore';
import { Button } from '../ui/Button';

const chartData = [
  { day: 'Mon', followUps: 18, deals: 4 },
  { day: 'Tue', followUps: 26, deals: 6 },
  { day: 'Wed', followUps: 23, deals: 5 },
  { day: 'Thu', followUps: 34, deals: 9 },
  { day: 'Fri', followUps: 41, deals: 12 },
  { day: 'Sat', followUps: 29, deals: 8 },
  { day: 'Sun', followUps: 37, deals: 11 },
];

export const DashboardPreviewSection: React.FC = () => {
  const navigate = useNavigate();
  const leads = useCrmStore((s) => s.leads);
  const tasks = useCrmStore((s) => s.tasks);

  const totalPipeline = leads.reduce((sum, l) => sum + l.value, 0);
  const pendingTasks = tasks.filter((t) => !t.completed).length;

  return (
    <section id="dashboard-preview" className="bg-neutral-50/70 py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="inline-block rounded-full bg-[#FEF8E2] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-neutral-900">
            Dashboard Preview
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-neutral-950 sm:text-5xl">
            Clarity at a single glance.
          </h2>
          <p className="mt-4 text-base text-neutral-600 sm:text-lg">
            Explore the live interactive dashboard below or jump straight into the full CRM
            workspace.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55 }}
          className="mt-12 rounded-[2rem] border border-neutral-200 bg-white p-5 shadow-[0_24px_80px_-20px_rgba(0,0,0,0.1)] sm:p-8"
        >
          {/* Top Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-neutral-100 pb-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                Live Demo Workspace
              </p>
              <h3 className="mt-1 text-xl font-bold text-neutral-950">
                SalesPulse Command Center
              </h3>
            </div>
            <Button variant="secondary" size="md" onClick={() => navigate('/app')}>
              Open Full Interactive CRM
              <ArrowUpRight className="h-4 w-4" />
            </Button>
          </div>

          {/* KPI Strip */}
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-neutral-100 bg-neutral-50/70 p-4">
              <p className="text-xs font-medium text-neutral-500">Active Pipeline Value</p>
              <p className="mt-1 text-2xl font-extrabold text-neutral-950">
                ${totalPipeline.toLocaleString()}
              </p>
              <span className="mt-1 inline-block text-xs font-semibold text-orange-600">
                {leads.length} active deals
              </span>
            </div>
            <div className="rounded-2xl border border-neutral-100 bg-neutral-50/70 p-4">
              <p className="text-xs font-medium text-neutral-500">Pending Follow-ups</p>
              <p className="mt-1 text-2xl font-extrabold text-neutral-950">{pendingTasks}</p>
              <span className="mt-1 inline-block text-xs font-semibold text-neutral-600">
                Scheduled for today
              </span>
            </div>
            <div className="rounded-2xl border border-neutral-100 bg-neutral-50/70 p-4">
              <p className="text-xs font-medium text-neutral-500">Automated Touchpoints</p>
              <p className="mt-1 text-2xl font-extrabold text-neutral-950">285</p>
              <span className="mt-1 inline-block text-xs font-semibold text-emerald-600">
                WhatsApp + Calls synced
              </span>
            </div>
          </div>

          {/* Chart & Activity Grid */}
          <div className="mt-6 grid gap-6 lg:grid-cols-12">
            <div className="rounded-2xl border border-neutral-100 bg-white p-5 lg:col-span-8">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-bold text-neutral-950">
                    Weekly Follow-up Velocity
                  </h4>
                  <p className="text-xs text-neutral-500">
                    Follow-ups completed vs. deals advanced
                  </p>
                </div>
                <span className="rounded-full bg-[#FEF8E2] px-3 py-1 text-xs font-semibold text-neutral-900">
                  +28% this week
                </span>
              </div>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="pulseYellow" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#F7D154" stopOpacity={0.55} />
                        <stop offset="95%" stopColor="#F7D154" stopOpacity={0.0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
                    <XAxis dataKey="day" tick={{ fontSize: 12, fill: '#737373' }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 12, fill: '#737373' }} axisLine={false} tickLine={false} />
                    <Tooltip
                      contentStyle={{
                        borderRadius: '14px',
                        border: '1px solid #e5e5e5',
                        boxShadow: '0 10px 30px rgba(0,0,0,0.08)',
                        fontSize: '12px',
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="followUps"
                      stroke="#F97316"
                      strokeWidth={2.5}
                      fillOpacity={1}
                      fill="url(#pulseYellow)"
                      name="Follow-ups"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-neutral-100 bg-neutral-50/50 p-5 lg:col-span-4">
              <div>
                <h4 className="text-sm font-bold text-neutral-950">Up Next Today</h4>
                <div className="mt-4 space-y-3">
                  {tasks.slice(0, 3).map((task) => (
                    <div
                      key={task.id}
                      className="flex items-start gap-3 rounded-xl border border-neutral-200/70 bg-white p-3"
                    >
                      <div className="mt-0.5 rounded-lg bg-[#FEF8E2] p-1.5 text-orange-600">
                        {task.type === 'WhatsApp' ? (
                          <MessageCircle className="h-3.5 w-3.5" />
                        ) : task.type === 'Call' ? (
                          <PhoneCall className="h-3.5 w-3.5" />
                        ) : (
                          <CheckCircle2 className="h-3.5 w-3.5" />
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-xs font-semibold text-neutral-950">
                          {task.title}
                        </p>
                        <p className="truncate text-[11px] text-neutral-500">
                          {task.leadName} · {task.dueTime}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <button
                onClick={() => navigate('/app/leads')}
                className="mt-4 w-full rounded-xl border border-neutral-200 bg-white py-2.5 text-xs font-semibold text-neutral-900 transition hover:bg-neutral-100 cursor-pointer"
              >
                Inspect Leads Table →
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
