import React, { useState } from 'react';
import { Calendar, CheckSquare, Clock, Send, Square, Trash2 } from 'lucide-react';
import {
  QUICK_REPLIES,
  WHATSAPP_VARIABLES,
  renderTemplateVariables,
  useWhatsAppStore,
} from '../../store/useWhatsAppStore';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';

export const WhatsAppBroadcastTab: React.FC = () => {
  const contacts = useWhatsAppStore((s) => s.contacts);
  const templates = useWhatsAppStore((s) => s.templates);
  const scheduledMessages = useWhatsAppStore((s) => s.scheduledMessages);
  const sendBroadcast = useWhatsAppStore((s) => s.sendBroadcast);
  const scheduleBroadcast = useWhatsAppStore((s) => s.scheduleBroadcast);
  const sendScheduledNow = useWhatsAppStore((s) => s.sendScheduledNow);
  const cancelScheduled = useWhatsAppStore((s) => s.cancelScheduled);

  const [selectedIds, setSelectedIds] = useState<string[]>([contacts[0]?.id, contacts[1]?.id].filter(Boolean));
  const [selectedTemplateId, setSelectedTemplateId] = useState(templates[0]?.id || '');
  const [messageBody, setMessageBody] = useState(templates[0]?.body || '');
  const [scheduleMode, setScheduleMode] = useState(false);
  const [scheduledDate, setScheduledDate] = useState('2026-12-24');
  const [scheduledTime, setScheduledTime] = useState('11:00 AM');
  const [feedback, setFeedback] = useState<string | null>(null);

  const toggleContact = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const selectAll = () => {
    if (selectedIds.length === contacts.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(contacts.map((c) => c.id));
    }
  };

  const handleTemplateChange = (id: string) => {
    setSelectedTemplateId(id);
    const tpl = templates.find((t) => t.id === id);
    if (tpl) setMessageBody(tpl.body);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedIds.length === 0 || !messageBody.trim()) return;

    if (scheduleMode) {
      scheduleBroadcast(selectedIds, messageBody, scheduledDate, scheduledTime);
      setFeedback(`Scheduled broadcast for ${selectedIds.length} contacts.`);
    } else {
      const tplName = templates.find((t) => t.id === selectedTemplateId)?.name;
      sendBroadcast(selectedIds, messageBody, tplName);
      setFeedback(`Broadcast sent to ${selectedIds.length} contacts (simulated).`);
    }

    setTimeout(() => setFeedback(null), 4000);
  };

  const previewContact = contacts.find((c) => selectedIds.includes(c.id)) || contacts[0];

  return (
    <div className="space-y-6">
      {feedback && (
        <div className="rounded-2xl border border-[#F7D154] bg-[#FEF8E2] px-4 py-3 text-xs font-semibold text-neutral-900">
          {feedback}
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Contact Selection */}
        <Card className="lg:col-span-5">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-neutral-950">Contact Selection</h2>
              <p className="text-xs text-neutral-500">
                {selectedIds.length} of {contacts.length} selected
              </p>
            </div>
            <button
              type="button"
              onClick={selectAll}
              className="text-xs font-semibold text-orange-600 hover:underline cursor-pointer"
            >
              {selectedIds.length === contacts.length ? 'Deselect All' : 'Select All'}
            </button>
          </div>

          <div className="space-y-2 max-h-80 overflow-y-auto">
            {contacts.map((c) => {
              const checked = selectedIds.includes(c.id);
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => toggleContact(c.id)}
                  className={`flex w-full items-center justify-between rounded-2xl border p-3 text-left transition cursor-pointer ${
                    checked
                      ? 'border-neutral-950 bg-[#FEF8E2]/60'
                      : 'border-neutral-100 bg-neutral-50/60 hover:bg-neutral-100/70'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    {checked ? (
                      <CheckSquare className="h-4 w-4 shrink-0 text-neutral-950" />
                    ) : (
                      <Square className="h-4 w-4 shrink-0 text-neutral-400" />
                    )}
                    <div className="min-w-0">
                      <p className="truncate text-xs font-bold text-neutral-950">{c.name}</p>
                      <p className="truncate text-[11px] text-neutral-500">
                        {c.company} · {c.phone}
                      </p>
                    </div>
                  </div>
                  <Badge variant="default" className="text-[10px]">
                    ${c.dealValue.toLocaleString()}
                  </Badge>
                </button>
              );
            })}
          </div>
        </Card>

        {/* Broadcast Composer */}
        <Card className="lg:col-span-7">
          <h2 className="text-base font-bold text-neutral-950">Broadcast Composer</h2>
          <p className="mt-0.5 text-xs text-neutral-500">
            Personalize with dynamic variables or pick a saved template.
          </p>

          <form onSubmit={handleSubmit} className="mt-4 space-y-4">
            <div>
              <label className="mb-1 block text-xs font-semibold text-neutral-600">
                Load Message Template
              </label>
              <select
                value={selectedTemplateId}
                onChange={(e) => handleTemplateChange(e.target.value)}
                className="w-full rounded-xl border border-neutral-200 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-neutral-950 cursor-pointer"
              >
                {templates.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.name} ({t.category})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2">
                <label className="text-xs font-semibold text-neutral-600">Message Body</label>
                <div className="flex flex-wrap gap-1">
                  {WHATSAPP_VARIABLES.map((v) => (
                    <button
                      key={v}
                      type="button"
                      onClick={() => setMessageBody((prev) => `${prev}${prev ? ' ' : ''}${v}`)}
                      className="rounded-md bg-[#FEF8E2] px-2 py-0.5 text-[11px] font-mono font-semibold text-neutral-900 hover:bg-[#F7D154] cursor-pointer"
                    >
                      {v}
                    </button>
                  ))}
                </div>
              </div>
              <textarea
                rows={4}
                value={messageBody}
                onChange={(e) => setMessageBody(e.target.value)}
                className="w-full rounded-2xl border border-neutral-200 p-3.5 text-sm outline-none focus:border-neutral-950"
              />
              {/* Quick Replies */}
              <div className="mt-2 flex flex-wrap gap-1.5">
                {QUICK_REPLIES.slice(0, 3).map((qr) => (
                  <button
                    key={qr}
                    type="button"
                    onClick={() => setMessageBody(qr)}
                    className="rounded-full border border-neutral-200 bg-neutral-50 px-2.5 py-1 text-[11px] text-neutral-600 hover:border-neutral-950 cursor-pointer"
                  >
                    + {qr}
                  </button>
                ))}
              </div>
            </div>

            {previewContact && messageBody && (
              <div className="rounded-2xl border border-neutral-100 bg-neutral-50/70 p-3.5 text-xs">
                <span className="font-bold text-neutral-500">Live Preview ({previewContact.name}): </span>
                <span className="text-neutral-900">
                  {renderTemplateVariables(messageBody, previewContact)}
                </span>
              </div>
            )}

            {/* Schedule Toggle */}
            <div className="flex flex-wrap items-center gap-4 rounded-2xl border border-neutral-100 bg-neutral-50/50 p-3.5">
              <label className="inline-flex items-center gap-2 text-xs font-semibold text-neutral-800 cursor-pointer">
                <input
                  type="checkbox"
                  checked={scheduleMode}
                  onChange={(e) => setScheduleMode(e.target.checked)}
                  className="h-4 w-4 accent-neutral-950 cursor-pointer"
                />
                Schedule for later
              </label>

              {scheduleMode && (
                <div className="flex flex-wrap items-center gap-2">
                  <input
                    type="date"
                    value={scheduledDate}
                    onChange={(e) => setScheduledDate(e.target.value)}
                    className="rounded-xl border border-neutral-200 bg-white px-3 py-1.5 text-xs outline-none"
                  />
                  <input
                    value={scheduledTime}
                    onChange={(e) => setScheduledTime(e.target.value)}
                    className="w-28 rounded-xl border border-neutral-200 bg-white px-3 py-1.5 text-xs outline-none"
                  />
                </div>
              )}
            </div>

            <div className="flex justify-end">
              <Button type="submit" variant="primary" size="md" disabled={selectedIds.length === 0}>
                {scheduleMode ? <Clock className="h-4 w-4" /> : <Send className="h-4 w-4" />}
                {scheduleMode
                  ? `Schedule for ${selectedIds.length} Contacts`
                  : `Send Broadcast (${selectedIds.length})`}
              </Button>
            </div>
          </form>
        </Card>
      </div>

      {/* Scheduled Messages Queue */}
      <Card className="p-0 overflow-hidden">
        <div className="border-b border-neutral-100 px-6 py-4">
          <h2 className="text-base font-bold text-neutral-950">Scheduled Messages</h2>
          <p className="text-xs text-neutral-500">Upcoming queued broadcasts and reminders</p>
        </div>
        <div className="divide-y divide-neutral-100">
          {scheduledMessages.map((item) => (
            <div
              key={item.id}
              className="flex flex-wrap items-center justify-between gap-4 px-6 py-4 text-xs"
            >
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-neutral-950">{item.recipientLabel}</span>
                  <Badge variant={item.status === 'Sent' ? 'green' : 'yellow'}>
                    {item.status}
                  </Badge>
                </div>
                <p className="mt-1 truncate text-neutral-600">{item.messagePreview}</p>
                <p className="mt-1 inline-flex items-center gap-1 text-[11px] text-neutral-400">
                  <Calendar className="h-3 w-3" />
                  {item.scheduledDate} · {item.scheduledTime} ({item.recipientCount} recipients)
                </p>
              </div>
              <div className="flex items-center gap-2">
                {item.status === 'Scheduled' && (
                  <Button variant="outline" size="sm" onClick={() => sendScheduledNow(item.id)}>
                    Send Now
                  </Button>
                )}
                <button
                  onClick={() => cancelScheduled(item.id)}
                  aria-label="Delete scheduled message"
                  className="rounded-lg p-1.5 text-neutral-400 hover:bg-orange-50 hover:text-orange-600 cursor-pointer"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
          {scheduledMessages.length === 0 && (
            <div className="py-8 text-center text-xs text-neutral-400">
              No scheduled messages queued.
            </div>
          )}
        </div>
      </Card>
    </div>
  );
};
