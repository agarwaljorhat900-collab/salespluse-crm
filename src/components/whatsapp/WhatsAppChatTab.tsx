import React, { useMemo, useState } from 'react';
import { CheckCheck, MessageCircle, Search, Send, Sparkles } from 'lucide-react';
import {
  QUICK_REPLIES,
  WHATSAPP_VARIABLES,
  renderTemplateVariables,
  useWhatsAppStore,
} from '../../store/useWhatsAppStore';
import { Card } from '../ui/Card';

export const WhatsAppChatTab: React.FC = () => {
  const contacts = useWhatsAppStore((s) => s.contacts);
  const threads = useWhatsAppStore((s) => s.threads);
  const sendChatMessage = useWhatsAppStore((s) => s.sendChatMessage);
  const markThreadRead = useWhatsAppStore((s) => s.markThreadRead);

  const [selectedContactId, setSelectedContactId] = useState(contacts[0]?.id || '');
  const [search, setSearch] = useState('');
  const [draft, setDraft] = useState('');

  const filteredContacts = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return contacts;
    return contacts.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.company.toLowerCase().includes(q) ||
        c.phone.includes(q)
    );
  }, [contacts, search]);

  const activeContact = contacts.find((c) => c.id === selectedContactId) || contacts[0];
  const activeThread = threads.find((t) => t.contactId === activeContact?.id);

  const handleSelectContact = (id: string) => {
    setSelectedContactId(id);
    markThreadRead(id);
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeContact || !draft.trim()) return;
    sendChatMessage(activeContact.id, draft);
    setDraft('');
  };

  return (
    <div className="grid gap-5 lg:grid-cols-12">
      {/* Contact List */}
      <Card className="p-0 overflow-hidden lg:col-span-4">
        <div className="border-b border-neutral-100 p-3.5">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-neutral-400" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search contacts..."
              className="w-full rounded-full border border-neutral-200 bg-neutral-50 py-1.5 pl-9 pr-3 text-xs outline-none focus:border-neutral-950 focus:bg-white"
            />
          </div>
        </div>

        <div className="divide-y divide-neutral-100 max-h-[480px] overflow-y-auto">
          {filteredContacts.map((c) => {
            const thread = threads.find((t) => t.contactId === c.id);
            const lastMsg = thread?.messages[thread.messages.length - 1];
            const isSelected = c.id === activeContact?.id;

            return (
              <button
                key={c.id}
                onClick={() => handleSelectContact(c.id)}
                className={`flex w-full items-start justify-between gap-3 p-4 text-left transition cursor-pointer ${
                  isSelected ? 'bg-[#FEF8E2]/80' : 'hover:bg-neutral-50'
                }`}
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-neutral-950">{c.name}</span>
                    {thread && thread.unread > 0 && (
                      <span className="flex h-4 w-4 items-center justify-center rounded-full bg-orange-500 text-[10px] font-bold text-white">
                        {thread.unread}
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] font-medium text-neutral-500">{c.company}</p>
                  {lastMsg && (
                    <p className="mt-1 truncate text-xs text-neutral-600">{lastMsg.text}</p>
                  )}
                </div>
                <span className="shrink-0 text-[10px] text-neutral-400">
                  {thread?.lastMessageAt || 'New'}
                </span>
              </button>
            );
          })}
        </div>
      </Card>

      {/* Active Chat History */}
      <Card className="flex flex-col justify-between p-0 overflow-hidden lg:col-span-8 min-h-[520px]">
        {activeContact ? (
          <>
            {/* Chat Header */}
            <div className="flex items-center justify-between border-b border-neutral-100 px-5 py-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-neutral-950 text-xs font-bold text-[#F7D154]">
                  {activeContact.name
                    .split(' ')
                    .map((n) => n[0])
                    .join('')}
                </div>
                <div>
                  <h2 className="text-sm font-bold text-neutral-950">{activeContact.name}</h2>
                  <p className="text-xs text-neutral-500">
                    {activeContact.company} · {activeContact.phone}
                  </p>
                </div>
              </div>
              <span className="rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-semibold text-emerald-700">
                Simulated WhatsApp
              </span>
            </div>

            {/* Messages */}
            <div className="flex-1 space-y-3 overflow-y-auto bg-neutral-50/50 p-5 max-h-[340px]">
              {(activeThread?.messages || []).map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.sender === 'agent' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[78%] rounded-2xl px-4 py-2.5 text-xs leading-relaxed shadow-xs ${
                      msg.sender === 'agent'
                        ? 'bg-neutral-950 text-white'
                        : 'border border-neutral-200 bg-white text-neutral-900'
                    }`}
                  >
                    <p>{msg.text}</p>
                    <div
                      className={`mt-1 flex items-center justify-end gap-1 text-[10px] ${
                        msg.sender === 'agent' ? 'text-neutral-400' : 'text-neutral-400'
                      }`}
                    >
                      <span>{msg.timestamp}</span>
                      {msg.sender === 'agent' && (
                        <CheckCheck className="h-3 w-3 text-[#F7D154]" />
                      )}
                    </div>
                  </div>
                </div>
              ))}
              {(!activeThread || activeThread.messages.length === 0) && (
                <div className="flex h-44 flex-col items-center justify-center text-center text-xs text-neutral-400">
                  <MessageCircle className="mb-2 h-6 w-6 text-neutral-300" />
                  No messages yet. Use a Quick Reply or type below to start chatting.
                </div>
              )}
            </div>

            {/* Quick Replies & Variables + Composer */}
            <div className="border-t border-neutral-100 bg-white p-4 space-y-3">
              {/* Quick Replies */}
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-neutral-400 mr-1">
                  <Sparkles className="h-3 w-3 text-orange-500" />
                  Quick Replies:
                </span>
                {QUICK_REPLIES.map((qr) => (
                  <button
                    key={qr}
                    type="button"
                    onClick={() => setDraft(qr)}
                    className="rounded-full border border-neutral-200 bg-neutral-50 px-2.5 py-1 text-[11px] font-medium text-neutral-700 hover:border-neutral-950 hover:bg-[#FEF8E2] cursor-pointer"
                  >
                    {qr}
                  </button>
                ))}
              </div>

              {/* Variables */}
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-[11px] font-semibold text-neutral-400 mr-1">Variables:</span>
                {WHATSAPP_VARIABLES.map((v) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => setDraft((prev) => `${prev}${prev ? ' ' : ''}${v}`)}
                    className="rounded-lg bg-[#FEF8E2] px-2 py-0.5 text-[11px] font-mono font-semibold text-neutral-900 hover:bg-[#F7D154] cursor-pointer"
                  >
                    {v}
                  </button>
                ))}
                {draft.includes('{{') && (
                  <span className="ml-auto text-[11px] text-neutral-500 truncate max-w-xs">
                    Preview: {renderTemplateVariables(draft, activeContact)}
                  </span>
                )}
              </div>

              <form onSubmit={handleSend} className="flex items-center gap-2">
                <input
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  placeholder={`Message ${activeContact.name}...`}
                  className="flex-1 rounded-full border border-neutral-200 bg-neutral-50 px-4 py-2.5 text-sm outline-none focus:border-neutral-950 focus:bg-white"
                />
                <button
                  type="submit"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-neutral-950 text-white transition hover:bg-neutral-800 cursor-pointer"
                  aria-label="Send message"
                >
                  <Send className="h-4 w-4" />
                </button>
              </form>
            </div>
          </>
        ) : (
          <div className="p-10 text-center text-sm text-neutral-500">Select a contact.</div>
        )}
      </Card>
    </div>
  );
};
