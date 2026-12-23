import React, { useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { BarChart3, Clock, Mail, Plus, Send } from 'lucide-react';
import mockData from '../../data/mockDashboardData.json';
import { useSettingsStore } from '../../store/useSettingsStore';
import { toast } from '../../store/useToastStore';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';

interface SentEmailItem {
  id: string;
  to: string;
  subject: string;
  body: string;
  scheduledFor: string;
  status: 'Sent' | 'Scheduled';
}

const emailAnalytics = [
  { name: 'Welcome', openRate: 78, replyRate: 31 },
  { name: 'Proposal', openRate: 68, replyRate: 24 },
  { name: 'Nudge', openRate: 54, replyRate: 18 },
  { name: 'Onboarding', openRate: 91, replyRate: 42 },
];

export const EmailPage: React.FC = () => {
  const { emailTemplates, addEmailTemplate, toggleEmailTemplate } = useSettingsStore();

  const [activeTab, setActiveTab] = useState<'compose' | 'campaigns' | 'templates' | 'analytics'>(
    'compose'
  );
  const [to, setTo] = useState('');
  const [subject, setSubject] = useState('');
  const [body, setBody] = useState('');
  const [scheduleDate, setScheduleDate] = useState('');
  const [sentEmails, setSentEmails] = useState<SentEmailItem[]>([
    {
      id: 'se-1',
      to: 'aarav@kiteflow.io',
      subject: 'KiteFlow Proposal & Onboarding Timeline',
      body: 'Sharing the updated 18-seat rollout schedule.',
      scheduledFor: 'Sent today, 1:15 PM',
      status: 'Sent',
    },
  ]);

  const [tplName, setTplName] = useState('');
  const [tplSubject, setTplSubject] = useState('');
  const [tplBody, setTplBody] = useState('');

  const handleSendEmail = (e: React.FormEvent) => {
    e.preventDefault();
    if (!to.trim() || !subject.trim()) return;
    const isScheduled = Boolean(scheduleDate);
    setSentEmails((prev) => [
      {
        id: `se-${Date.now()}`,
        to: to.trim(),
        subject: subject.trim(),
        body: body.trim(),
        scheduledFor: isScheduled ? `Scheduled: ${scheduleDate}` : 'Sent just now',
        status: isScheduled ? 'Scheduled' : 'Sent',
      },
      ...prev,
    ]);
    toast.success(isScheduled ? 'Email scheduled!' : 'Email sent (simulated)!');
    setTo('');
    setSubject('');
    setBody('');
    setScheduleDate('');
  };

  const handleCreateTemplate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!tplName.trim() || !tplSubject.trim()) return;
    addEmailTemplate({
      name: tplName.trim(),
      subject: tplSubject.trim(),
      body: tplBody.trim() || 'Hi {{name}}, following up!',
      active: true,
    });
    toast.success('Email template saved');
    setTplName('');
    setTplSubject('');
    setTplBody('');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-2xl font-extrabold tracking-tight text-neutral-950 dark:text-white sm:text-3xl">
              Email Workspace
            </h1>
            <Badge variant="yellow">Frontend Demo</Badge>
          </div>
          <p className="mt-1 text-sm text-neutral-500">
            Compose, schedule, manage templates, run campaigns, and track email analytics.
          </p>
        </div>

        <div className="inline-flex flex-wrap rounded-full border border-neutral-200 bg-white p-1 dark:border-neutral-800 dark:bg-neutral-900">
          {(
            [
              { id: 'compose', label: 'Compose & Schedule', icon: Send },
              { id: 'campaigns', label: 'Campaigns', icon: Mail },
              { id: 'templates', label: 'Templates', icon: Plus },
              { id: 'analytics', label: 'Analytics', icon: BarChart3 },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-neutral-950 text-white dark:bg-[#F7D154] dark:text-neutral-950'
                    : 'text-neutral-600 hover:text-neutral-950 dark:text-neutral-400'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Compose & Scheduling */}
      {activeTab === 'compose' && (
        <div className="grid gap-6 lg:grid-cols-12">
          <Card className="lg:col-span-7">
            <h2 className="text-base font-bold text-neutral-950 dark:text-white">Compose Email</h2>
            <form onSubmit={handleSendEmail} className="mt-4 space-y-3.5">
              <div>
                <label className="mb-1 block text-xs font-semibold text-neutral-600">
                  Load Template
                </label>
                <select
                  onChange={(e) => {
                    const found = emailTemplates.find((t) => t.id === e.target.value);
                    if (found) {
                      setSubject(found.subject);
                      setBody(found.body);
                    }
                  }}
                  className="w-full rounded-xl border border-neutral-200 bg-white px-3.5 py-2 text-xs outline-none dark:border-neutral-700 dark:bg-neutral-800"
                >
                  <option value="">Choose a template...</option>
                  {emailTemplates.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.name}
                    </option>
                  ))}
                </select>
              </div>

              <input
                type="email"
                required
                value={to}
                onChange={(e) => setTo(e.target.value)}
                placeholder="Recipient email (e.g. aarav@kiteflow.io)"
                className="w-full rounded-xl border border-neutral-200 px-3.5 py-2.5 text-sm outline-none focus:border-neutral-950 dark:border-neutral-700 dark:bg-neutral-800"
              />

              <input
                required
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Email subject"
                className="w-full rounded-xl border border-neutral-200 px-3.5 py-2.5 text-sm outline-none focus:border-neutral-950 dark:border-neutral-700 dark:bg-neutral-800"
              />

              <textarea
                rows={5}
                required
                value={body}
                onChange={(e) => setBody(e.target.value)}
                placeholder="Write your follow-up message..."
                className="w-full rounded-2xl border border-neutral-200 p-3.5 text-sm outline-none focus:border-neutral-950 dark:border-neutral-700 dark:bg-neutral-800"
              />

              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-xs text-neutral-500">
                  <Clock className="h-4 w-4 text-orange-500" />
                  <span>Optional schedule:</span>
                  <input
                    type="datetime-local"
                    value={scheduleDate}
                    onChange={(e) => setScheduleDate(e.target.value)}
                    className="rounded-xl border border-neutral-200 px-2.5 py-1 text-xs outline-none dark:border-neutral-700 dark:bg-neutral-800"
                  />
                </div>
                <Button type="submit" variant="primary" size="md">
                  <Send className="h-4 w-4" />
                  {scheduleDate ? 'Schedule Email' : 'Send Email'}
                </Button>
              </div>
            </form>
          </Card>

          <Card className="lg:col-span-5 p-0 overflow-hidden">
            <div className="border-b border-neutral-100 px-5 py-4 dark:border-neutral-800">
              <h2 className="text-base font-bold text-neutral-950 dark:text-white">
                Sent &amp; Scheduled
              </h2>
            </div>
            <div className="divide-y divide-neutral-100 dark:divide-neutral-800">
              {sentEmails.map((em) => (
                <div key={em.id} className="px-5 py-4 text-xs">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-neutral-950 dark:text-white">{em.to}</span>
                    <Badge variant={em.status === 'Sent' ? 'green' : 'yellow'}>
                      {em.status}
                    </Badge>
                  </div>
                  <p className="mt-1 font-semibold text-neutral-700 dark:text-neutral-300">
                    {em.subject}
                  </p>
                  <p className="mt-1 text-[11px] text-neutral-400">{em.scheduledFor}</p>
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}

      {/* Campaigns */}
      {activeTab === 'campaigns' && (
        <Card className="divide-y divide-neutral-100 p-0 overflow-hidden dark:divide-neutral-800">
          {mockData.emailCampaigns.map((camp) => (
            <div
              key={camp.id}
              className="flex flex-col justify-between gap-4 px-6 py-5 sm:flex-row sm:items-center"
            >
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-neutral-100 text-neutral-900 dark:bg-neutral-800 dark:text-white">
                  <Mail className="h-4 w-4" />
                </div>
                <div>
                  <h2 className="text-sm font-bold text-neutral-950 dark:text-white">
                    {camp.subject}
                  </h2>
                  <p className="mt-0.5 text-xs text-neutral-500">{camp.recipientGroup}</p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 text-xs">
                <div>
                  <span className="text-neutral-400">Open Rate: </span>
                  <span className="font-bold text-neutral-950 dark:text-white">
                    {camp.openRate}
                  </span>
                </div>
                <div>
                  <span className="text-neutral-400">Reply Rate: </span>
                  <span className="font-bold text-emerald-600">{camp.replyRate}</span>
                </div>
                <Badge
                  variant={
                    camp.status === 'Active'
                      ? 'green'
                      : camp.status === 'Scheduled'
                      ? 'yellow'
                      : 'default'
                  }
                >
                  {camp.status}
                </Badge>
              </div>
            </div>
          ))}
        </Card>
      )}

      {/* Templates */}
      {activeTab === 'templates' && (
        <div className="grid gap-6 lg:grid-cols-12">
          <Card className="lg:col-span-5">
            <h2 className="text-base font-bold text-neutral-950 dark:text-white">
              Create Email Template
            </h2>
            <form onSubmit={handleCreateTemplate} className="mt-4 space-y-3">
              <input
                required
                value={tplName}
                onChange={(e) => setTplName(e.target.value)}
                placeholder="Template name"
                className="w-full rounded-xl border border-neutral-200 px-3.5 py-2 text-xs outline-none dark:border-neutral-700 dark:bg-neutral-800"
              />
              <input
                required
                value={tplSubject}
                onChange={(e) => setTplSubject(e.target.value)}
                placeholder="Subject line"
                className="w-full rounded-xl border border-neutral-200 px-3.5 py-2 text-xs outline-none dark:border-neutral-700 dark:bg-neutral-800"
              />
              <textarea
                rows={3}
                value={tplBody}
                onChange={(e) => setTplBody(e.target.value)}
                placeholder="Body with {{name}} and {{company}}..."
                className="w-full rounded-xl border border-neutral-200 p-3 text-xs outline-none dark:border-neutral-700 dark:bg-neutral-800"
              />
              <Button type="submit" variant="primary" size="sm">
                <Plus className="h-3.5 w-3.5" />
                Save Template
              </Button>
            </form>
          </Card>

          <div className="space-y-3 lg:col-span-7">
            {emailTemplates.map((tpl) => (
              <Card key={tpl.id} className="p-5">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-neutral-950 dark:text-white">{tpl.name}</h3>
                  <button
                    onClick={() => toggleEmailTemplate(tpl.id)}
                    className="rounded-full border border-neutral-200 px-3 py-1 text-xs font-semibold cursor-pointer dark:border-neutral-700"
                  >
                    {tpl.active ? 'Active' : 'Paused'}
                  </button>
                </div>
                <p className="mt-1 text-xs font-medium text-neutral-700 dark:text-neutral-300">
                  Subject: {tpl.subject}
                </p>
                <p className="mt-1.5 text-xs text-neutral-500">{tpl.body}</p>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Analytics */}
      {activeTab === 'analytics' && (
        <Card>
          <h2 className="mb-1 text-base font-bold text-neutral-950 dark:text-white">
            Email Open &amp; Reply Rates (%)
          </h2>
          <p className="mb-4 text-xs text-neutral-500">Performance across email sequences</p>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={emailAnalytics} margin={{ top: 10, right: 10, left: -15, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
                <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#737373' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#737373' }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    borderRadius: '14px',
                    border: '1px solid #e5e5e5',
                    fontSize: '12px',
                  }}
                />
                <Bar dataKey="openRate" fill="#F7D154" radius={[8, 8, 0, 0]} name="Open Rate (%)" />
                <Bar dataKey="replyRate" fill="#F97316" radius={[8, 8, 0, 0]} name="Reply Rate (%)" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      )}
    </div>
  );
};
