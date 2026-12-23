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
import { Plus, Rocket } from 'lucide-react';
import { WHATSAPP_VARIABLES, useWhatsAppStore } from '../../store/useWhatsAppStore';
import type { WhatsAppMessageTemplate } from '../../types/whatsapp';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { Modal } from '../ui/Modal';

export const WhatsAppCampaignsTab: React.FC = () => {
  const templates = useWhatsAppStore((s) => s.templates);
  const campaigns = useWhatsAppStore((s) => s.campaigns);
  const contacts = useWhatsAppStore((s) => s.contacts);
  const addTemplate = useWhatsAppStore((s) => s.addTemplate);
  const toggleTemplate = useWhatsAppStore((s) => s.toggleTemplate);
  const createCampaign = useWhatsAppStore((s) => s.createCampaign);

  const [tplModalOpen, setTplModalOpen] = useState(false);
  const [tplName, setTplName] = useState('');
  const [tplCategory, setTplCategory] = useState<WhatsAppMessageTemplate['category']>('Follow-up');
  const [tplBody, setTplBody] = useState('Hi {{name}}, following up on {{company}}!');

  const [campName, setCampName] = useState('');
  const [campTplId, setCampTplId] = useState(templates[0]?.id || '');
  const [campSchedule, setCampSchedule] = useState('Dec 26, 2026 · 10:00 AM');
  const [sendNow, setSendNow] = useState(true);

  const handleCreateTemplate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!tplName.trim() || !tplBody.trim()) return;
    addTemplate({
      name: tplName.trim(),
      category: tplCategory,
      body: tplBody.trim(),
      active: true,
    });
    setTplName('');
    setTplModalOpen(false);
  };

  const handleCreateCampaign = (e: React.FormEvent) => {
    e.preventDefault();
    if (!campName.trim() || !campTplId) return;
    createCampaign({
      name: campName.trim(),
      templateId: campTplId,
      contactIds: contacts.map((c) => c.id),
      scheduledFor: campSchedule,
      sendNow,
    });
    setCampName('');
  };

  return (
    <div className="space-y-6">
      {/* Analytics Overview */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Card className="p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
            Total Delivered
          </p>
          <p className="mt-2 text-2xl font-extrabold text-neutral-950">
            {campaigns.reduce((s, c) => s + c.delivered, 0)}
          </p>
          <p className="mt-1 text-xs font-semibold text-emerald-600">98.4% delivery rate</p>
        </Card>
        <Card className="p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
            Messages Read
          </p>
          <p className="mt-2 text-2xl font-extrabold text-neutral-950">
            {campaigns.reduce((s, c) => s + c.read, 0)}
          </p>
          <p className="mt-1 text-xs text-neutral-500">Avg read within 14 mins</p>
        </Card>
        <Card className="p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
            Replies Received
          </p>
          <p className="mt-2 text-2xl font-extrabold text-neutral-950">
            {campaigns.reduce((s, c) => s + c.replied, 0)}
          </p>
          <p className="mt-1 text-xs font-semibold text-orange-600">43% reply rate</p>
        </Card>
      </div>

      {/* Analytics Chart + Campaign Builder */}
      <div className="grid gap-6 lg:grid-cols-12">
        <Card className="lg:col-span-7">
          <h2 className="mb-1 text-base font-bold text-neutral-950">Campaign Analytics</h2>
          <p className="mb-4 text-xs text-neutral-500">
            Delivered vs. Read vs. Replied across WhatsApp campaigns
          </p>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={campaigns} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
                <XAxis dataKey="name" tick={{ fontSize: 10, fill: '#737373' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#737373' }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    borderRadius: '14px',
                    border: '1px solid #e5e5e5',
                    fontSize: '12px',
                  }}
                />
                <Bar dataKey="delivered" fill="#0A0A0A" radius={[6, 6, 0, 0]} name="Delivered" />
                <Bar dataKey="read" fill="#F7D154" radius={[6, 6, 0, 0]} name="Read" />
                <Bar dataKey="replied" fill="#F97316" radius={[6, 6, 0, 0]} name="Replied" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Campaign Builder */}
        <Card className="lg:col-span-5 bg-[#FEF8E2]/45 border-[#F7D154]/60">
          <h2 className="text-base font-bold text-neutral-950">Campaign Builder</h2>
          <p className="mt-0.5 text-xs text-neutral-600">
            Launch or schedule a campaign to all {contacts.length} WhatsApp contacts.
          </p>

          <form onSubmit={handleCreateCampaign} className="mt-4 space-y-3.5">
            <div>
              <label className="mb-1 block text-xs font-semibold text-neutral-700">
                Campaign Name
              </label>
              <input
                required
                value={campName}
                onChange={(e) => setCampName(e.target.value)}
                placeholder="e.g. January Demo Follow-up"
                className="w-full rounded-xl border border-neutral-200 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-neutral-950"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-neutral-700">
                Select Template
              </label>
              <select
                value={campTplId}
                onChange={(e) => setCampTplId(e.target.value)}
                className="w-full rounded-xl border border-neutral-200 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-neutral-950"
              >
                {templates.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-4 pt-1">
              <label className="inline-flex items-center gap-2 text-xs font-semibold text-neutral-800 cursor-pointer">
                <input
                  type="radio"
                  checked={sendNow}
                  onChange={() => setSendNow(true)}
                  className="accent-neutral-950"
                />
                Send Immediately
              </label>
              <label className="inline-flex items-center gap-2 text-xs font-semibold text-neutral-800 cursor-pointer">
                <input
                  type="radio"
                  checked={!sendNow}
                  onChange={() => setSendNow(false)}
                  className="accent-neutral-950"
                />
                Schedule
              </label>
            </div>

            {!sendNow && (
              <input
                value={campSchedule}
                onChange={(e) => setCampSchedule(e.target.value)}
                className="w-full rounded-xl border border-neutral-200 bg-white px-3.5 py-2 text-xs outline-none"
              />
            )}

            <Button type="submit" variant="primary" size="md" className="w-full">
              <Rocket className="h-4 w-4" />
              {sendNow ? 'Launch Campaign Now' : 'Schedule Campaign'}
            </Button>
          </form>
        </Card>
      </div>

      {/* Message Templates */}
      <div>
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="text-base font-bold text-neutral-950">Message Templates</h2>
            <p className="text-xs text-neutral-500">
              Reusable templates with dynamic CRM variables
            </p>
          </div>
          <Button variant="outline" size="sm" onClick={() => setTplModalOpen(true)}>
            <Plus className="h-3.5 w-3.5" />
            New Template
          </Button>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {templates.map((tpl) => (
            <Card key={tpl.id} className="p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm font-bold text-neutral-950">{tpl.name}</h3>
                    <Badge variant={tpl.active ? 'green' : 'default'}>
                      {tpl.active ? 'Active' : 'Paused'}
                    </Badge>
                  </div>
                  <p className="mt-0.5 text-[11px] text-neutral-500">Category: {tpl.category}</p>
                </div>
                <button
                  onClick={() => toggleTemplate(tpl.id)}
                  className="rounded-full border border-neutral-200 px-3 py-1 text-xs font-semibold text-neutral-700 hover:bg-neutral-950 hover:text-white cursor-pointer"
                >
                  {tpl.active ? 'Pause' : 'Activate'}
                </button>
              </div>
              <p className="mt-3 rounded-2xl bg-neutral-50 p-3.5 text-xs leading-relaxed text-neutral-700">
                {tpl.body}
              </p>
              <div className="mt-3 flex items-center justify-between text-[11px] text-neutral-400">
                <span>Variables: {tpl.variables.map((v) => `{{${v}}}`).join(', ') || 'None'}</span>
                <span>Sent {tpl.sentCount} times</span>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Add Template Modal */}
      <Modal
        isOpen={tplModalOpen}
        onClose={() => setTplModalOpen(false)}
        title="Create Message Template"
        subtitle="Use variables like {{name}}, {{company}}, {{owner}}, and {{value}}."
      >
        <form onSubmit={handleCreateTemplate} className="space-y-4">
          <div>
            <label className="mb-1 block text-xs font-semibold text-neutral-600">
              Template Name
            </label>
            <input
              required
              value={tplName}
              onChange={(e) => setTplName(e.target.value)}
              placeholder="e.g. Demo Reminder"
              className="w-full rounded-xl border border-neutral-200 px-3.5 py-2.5 text-sm outline-none focus:border-neutral-950"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-neutral-600">Category</label>
            <select
              value={tplCategory}
              onChange={(e) =>
                setTplCategory(e.target.value as WhatsAppMessageTemplate['category'])
              }
              className="w-full rounded-xl border border-neutral-200 px-3.5 py-2.5 text-sm outline-none focus:border-neutral-950"
            >
              <option value="Follow-up">Follow-up</option>
              <option value="Welcome">Welcome</option>
              <option value="Reminder">Reminder</option>
              <option value="Promotion">Promotion</option>
            </select>
          </div>
          <div>
            <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2">
              <label className="text-xs font-semibold text-neutral-600">Template Body</label>
              <div className="flex gap-1">
                {WHATSAPP_VARIABLES.map((v) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => setTplBody((prev) => `${prev} ${v}`)}
                    className="rounded bg-[#FEF8E2] px-1.5 py-0.5 text-[10px] font-mono font-semibold text-neutral-900 cursor-pointer"
                  >
                    {v}
                  </button>
                ))}
              </div>
            </div>
            <textarea
              rows={3}
              required
              value={tplBody}
              onChange={(e) => setTplBody(e.target.value)}
              className="w-full rounded-xl border border-neutral-200 p-3 text-sm outline-none focus:border-neutral-950"
            />
          </div>
          <div className="flex justify-end gap-3">
            <Button type="button" variant="ghost" onClick={() => setTplModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary">
              Save Template
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
