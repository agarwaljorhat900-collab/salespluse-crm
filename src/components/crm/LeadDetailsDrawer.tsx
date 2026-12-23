import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Clock,
  Edit3,
  FileText,
  Mail,
  Paperclip,
  Phone,
  Plus,
  Send,
  Tag,
  Trash2,
  Upload,
  UserCheck,
  X,
} from 'lucide-react';
import { LEAD_STAGES } from '../../constants/crm';
import { useAuthStore } from '../../store/useAuthStore';
import { useCrmStore } from '../../store/useCrmStore';
import { useCustomerStore } from '../../store/useCustomerStore';
import { useDealStore } from '../../store/useDealStore';
import { toast } from '../../store/useToastStore';
import type { Lead, LeadStage } from '../../types/crm';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';

interface LeadDetailsDrawerProps {
  lead: Lead | null;
  onClose: () => void;
  onEdit: (lead: Lead) => void;
}

export const LeadDetailsDrawer: React.FC<LeadDetailsDrawerProps> = ({
  lead,
  onClose,
  onEdit,
}) => {
  const [activeTab, setActiveTab] = useState<'timeline' | 'notes' | 'attachments'>('timeline');
  const [newTag, setNewTag] = useState('');
  const [noteInput, setNoteInput] = useState('');

  const navigate = useNavigate();
  const authUser = useAuthStore((s) => s.user);
  const updateLeadStage = useCrmStore((s) => s.updateLeadStage);
  const addLeadNote = useCrmStore((s) => s.addLeadNote);
  const addLeadTag = useCrmStore((s) => s.addLeadTag);
  const removeLeadTag = useCrmStore((s) => s.removeLeadTag);
  const addLeadAttachment = useCrmStore((s) => s.addLeadAttachment);
  const removeLeadAttachment = useCrmStore((s) => s.removeLeadAttachment);
  const convertFromLead = useCustomerStore((s) => s.convertFromLead);
  const addDeal = useDealStore((s) => s.addDeal);

  const handleConvertToCustomer = () => {
    if (!lead) return;
    convertFromLead(lead);
    if (lead.stage !== 'Won') {
      updateLeadStage(lead.id, 'Won');
    }
    addDeal({
      title: `${lead.company} — Converted Deal`,
      customer: lead.name,
      company: lead.company,
      value: lead.value,
      probability: 100,
      expectedCloseDate: new Date().toISOString().slice(0, 10),
      owner: lead.owner,
      notes: `Converted from Lead (${lead.source})`,
      stage: 'Won',
    });
    toast.success(`${lead.name} converted to Customer!`, 'Inherited notes, files, and timeline.');
    onClose();
    navigate('/app/customers');
  };

  const handleAddTag = (e: React.FormEvent) => {
    e.preventDefault();
    if (!lead || !newTag.trim()) return;
    addLeadTag(lead.id, newTag);
    setNewTag('');
  };

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!lead || !noteInput.trim()) return;
    addLeadNote(lead.id, noteInput, authUser?.name || lead.owner);
    setNoteInput('');
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!lead || !e.target.files?.length) return;
    const file = e.target.files[0];
    const sizeKb = file.size / 1024;
    const formattedSize =
      sizeKb > 1024 ? `${(sizeKb / 1024).toFixed(1)} MB` : `${Math.max(1, Math.round(sizeKb))} KB`;

    addLeadAttachment(lead.id, {
      name: file.name,
      size: formattedSize,
      type: file.type || 'application/octet-stream',
    });
    e.target.value = '';
  };

  return (
    <AnimatePresence>
      {lead && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-neutral-950/35 backdrop-blur-xs"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 280 }}
            className="relative z-10 flex h-full w-full max-w-xl flex-col bg-white shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-neutral-100 p-6">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-xl font-extrabold text-neutral-950">{lead.name}</h2>
                  <Badge
                    variant={
                      lead.priority === 'High'
                        ? 'orange'
                        : lead.priority === 'Medium'
                        ? 'yellow'
                        : 'default'
                    }
                  >
                    {lead.priority} Priority
                  </Badge>
                </div>
                <p className="mt-1 text-sm text-neutral-500">
                  {lead.company} · Source: <strong className="text-neutral-800">{lead.source}</strong>
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="secondary" size="sm" onClick={handleConvertToCustomer}>
                  <UserCheck className="h-3.5 w-3.5" />
                  Convert
                </Button>
                <Button variant="outline" size="sm" onClick={() => onEdit(lead)}>
                  <Edit3 className="h-3.5 w-3.5" />
                  Edit
                </Button>
                <button
                  onClick={onClose}
                  aria-label="Close lead details"
                  className="rounded-full p-2 text-neutral-400 hover:bg-neutral-100 hover:text-neutral-950 cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {/* Key Stats & Status */}
              <div className="grid gap-3 rounded-2xl border border-neutral-100 bg-neutral-50/70 p-4 sm:grid-cols-3">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-neutral-400">
                    Expected Revenue
                  </span>
                  <p className="mt-1 text-lg font-extrabold text-neutral-950">
                    ${lead.value.toLocaleString()}
                  </p>
                </div>
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-neutral-400">
                    Assigned To
                  </span>
                  <p className="mt-1 text-sm font-bold text-neutral-950">{lead.owner}</p>
                </div>
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-neutral-400">
                    Status
                  </span>
                  <select
                    value={lead.stage}
                    onChange={(e) => updateLeadStage(lead.id, e.target.value as LeadStage)}
                    className="mt-1 w-full rounded-xl border border-neutral-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-neutral-950 outline-none focus:border-neutral-950 cursor-pointer"
                  >
                    {LEAD_STAGES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Contact Info */}
              <div className="grid gap-3 text-xs sm:grid-cols-2">
                <div className="flex items-center gap-2.5 rounded-2xl border border-neutral-100 p-3.5">
                  <Mail className="h-4 w-4 text-neutral-400" />
                  <span className="truncate font-medium text-neutral-800">{lead.email}</span>
                </div>
                <div className="flex items-center gap-2.5 rounded-2xl border border-neutral-100 p-3.5">
                  <Phone className="h-4 w-4 text-neutral-400" />
                  <span className="font-medium text-neutral-800">{lead.phone}</span>
                </div>
              </div>

              {/* Tags */}
              <div>
                <div className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-neutral-500">
                  <Tag className="h-3.5 w-3.5" />
                  Tags
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {lead.tags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#FEF8E2] px-3 py-1 text-xs font-semibold text-neutral-900"
                    >
                      {tag}
                      <button
                        onClick={() => removeLeadTag(lead.id, tag)}
                        className="text-neutral-500 hover:text-orange-600 cursor-pointer"
                        aria-label={`Remove tag ${tag}`}
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </span>
                  ))}
                  <form onSubmit={handleAddTag} className="inline-flex items-center gap-1">
                    <input
                      value={newTag}
                      onChange={(e) => setNewTag(e.target.value)}
                      placeholder="+ Add tag"
                      className="w-28 rounded-full border border-neutral-200 px-3 py-1 text-xs outline-none focus:border-neutral-950"
                    />
                    <button
                      type="submit"
                      aria-label="Add tag"
                      className="rounded-full bg-neutral-950 p-1 text-white hover:bg-neutral-800 cursor-pointer"
                    >
                      <Plus className="h-3 w-3" />
                    </button>
                  </form>
                </div>
              </div>

              {/* Tabs: Timeline, Notes, Attachments */}
              <div>
                <div className="flex gap-2 border-b border-neutral-100 pb-3">
                  {(
                    [
                      { id: 'timeline', label: `Timeline (${lead.timeline.length})` },
                      { id: 'notes', label: `Notes (${lead.notesList.length})` },
                      { id: 'attachments', label: `Attachments (${lead.attachments.length})` },
                    ] as const
                  ).map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`rounded-full px-4 py-1.5 text-xs font-semibold transition cursor-pointer ${
                        activeTab === tab.id
                          ? 'bg-neutral-950 text-white'
                          : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                {/* Timeline Tab */}
                {activeTab === 'timeline' && (
                  <div className="mt-4 space-y-3">
                    {lead.timeline.map((ev) => (
                      <div
                        key={ev.id}
                        className="flex items-start gap-3 rounded-2xl border border-neutral-100 bg-neutral-50/60 p-3.5"
                      >
                        <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white text-orange-500 shadow-xs">
                          <Clock className="h-3.5 w-3.5" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-xs font-semibold text-neutral-950">{ev.message}</p>
                          <p className="mt-0.5 text-[11px] text-neutral-500">
                            {ev.actor} · {ev.timestamp}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Notes Tab */}
                {activeTab === 'notes' && (
                  <div className="mt-4 space-y-4">
                    <form onSubmit={handleAddNote} className="space-y-2">
                      <textarea
                        rows={3}
                        value={noteInput}
                        onChange={(e) => setNoteInput(e.target.value)}
                        placeholder="Write a call summary or follow-up note..."
                        className="w-full rounded-2xl border border-neutral-200 p-3 text-sm outline-none focus:border-neutral-950"
                      />
                      <div className="flex justify-end">
                        <Button type="submit" variant="primary" size="sm">
                          <Send className="h-3.5 w-3.5" />
                          Add Note
                        </Button>
                      </div>
                    </form>

                    <div className="space-y-2.5">
                      {lead.notesList.map((n) => (
                        <div
                          key={n.id}
                          className="rounded-2xl border border-neutral-100 bg-neutral-50/70 p-3.5"
                        >
                          <p className="text-xs leading-relaxed text-neutral-800">{n.content}</p>
                          <p className="mt-2 text-[11px] text-neutral-400">
                            {n.author} · {n.createdAt}
                          </p>
                        </div>
                      ))}
                      {lead.notesList.length === 0 && (
                        <p className="py-6 text-center text-xs text-neutral-400">
                          No notes added yet.
                        </p>
                      )}
                    </div>
                  </div>
                )}

                {/* Attachments Tab */}
                {activeTab === 'attachments' && (
                  <div className="mt-4 space-y-4">
                    <label className="flex cursor-pointer items-center justify-center gap-2 rounded-2xl border border-dashed border-neutral-300 bg-neutral-50/50 py-5 text-xs font-semibold text-neutral-700 transition hover:border-neutral-950 hover:bg-neutral-50">
                      <Upload className="h-4 w-4 text-orange-500" />
                      <span>Upload Proposal, Contract, or Asset</span>
                      <input type="file" onChange={handleFileUpload} className="hidden" />
                    </label>

                    <div className="space-y-2.5">
                      {lead.attachments.map((att) => (
                        <div
                          key={att.id}
                          className="flex items-center justify-between gap-3 rounded-2xl border border-neutral-100 bg-white p-3.5"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FEF8E2] text-orange-600">
                              {att.name.endsWith('.pdf') ? (
                                <FileText className="h-4 w-4" />
                              ) : (
                                <Paperclip className="h-4 w-4" />
                              )}
                            </div>
                            <div className="min-w-0">
                              <p className="truncate text-xs font-bold text-neutral-950">
                                {att.name}
                              </p>
                              <p className="text-[11px] text-neutral-400">
                                {att.size} · {att.uploadedAt}
                              </p>
                            </div>
                          </div>
                          <button
                            onClick={() => removeLeadAttachment(lead.id, att.id)}
                            aria-label="Delete attachment"
                            className="rounded-lg p-1.5 text-neutral-400 hover:bg-orange-50 hover:text-orange-600 cursor-pointer"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      ))}
                      {lead.attachments.length === 0 && (
                        <p className="py-6 text-center text-xs text-neutral-400">
                          No attachments uploaded yet.
                        </p>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};
