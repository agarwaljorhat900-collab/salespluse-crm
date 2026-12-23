import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Building2,
  Clock,
  FileText,
  Globe,
  Mail,
  MapPin,
  Phone,
  Plus,
  Receipt,
  Send,
  Tag,
  Trash2,
  Upload,
  UserPlus,
  X,
} from 'lucide-react';
import { useAuthStore } from '../../store/useAuthStore';
import { useCustomerStore } from '../../store/useCustomerStore';
import type { Customer, CustomerStatus } from '../../types/customer';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';

interface CustomerProfileDrawerProps {
  customer: Customer | null;
  onClose: () => void;
}

const statuses: CustomerStatus[] = ['Active', 'Onboarding', 'VIP', 'At Risk'];

export const CustomerProfileDrawer: React.FC<CustomerProfileDrawerProps> = ({
  customer,
  onClose,
}) => {
  const [activeTab, setActiveTab] = useState<
    'overview' | 'invoices' | 'activities' | 'timeline' | 'notes' | 'files'
  >('overview');
  const [newTag, setNewTag] = useState('');
  const [noteInput, setNoteInput] = useState('');
  const [showAddContact, setShowAddContact] = useState(false);
  const [contactName, setContactName] = useState('');
  const [contactRole, setContactRole] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactPhone, setContactPhone] = useState('');

  const authUser = useAuthStore((s) => s.user);
  const updateCustomerStatus = useCustomerStore((s) => s.updateCustomerStatus);
  const addCustomerNote = useCustomerStore((s) => s.addCustomerNote);
  const addCustomerTag = useCustomerStore((s) => s.addCustomerTag);
  const removeCustomerTag = useCustomerStore((s) => s.removeCustomerTag);
  const addCustomerFile = useCustomerStore((s) => s.addCustomerFile);
  const removeCustomerFile = useCustomerStore((s) => s.removeCustomerFile);
  const addContactPerson = useCustomerStore((s) => s.addContactPerson);

  const handleAddTag = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customer || !newTag.trim()) return;
    addCustomerTag(customer.id, newTag);
    setNewTag('');
  };

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customer || !noteInput.trim()) return;
    addCustomerNote(customer.id, noteInput, authUser?.name || customer.accountOwner);
    setNoteInput('');
  };

  const handleAddContact = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customer || !contactName.trim() || !contactEmail.trim()) return;
    addContactPerson(customer.id, {
      name: contactName.trim(),
      role: contactRole.trim() || 'Team Member',
      email: contactEmail.trim(),
      phone: contactPhone.trim() || '—',
    });
    setContactName('');
    setContactRole('');
    setContactEmail('');
    setContactPhone('');
    setShowAddContact(false);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!customer || !e.target.files?.length) return;
    const file = e.target.files[0];
    const kb = file.size / 1024;
    const formattedSize = kb > 1024 ? `${(kb / 1024).toFixed(1)} MB` : `${Math.max(1, Math.round(kb))} KB`;
    addCustomerFile(customer.id, { name: file.name, size: formattedSize });
    e.target.value = '';
  };

  return (
    <AnimatePresence>
      {customer && (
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
            className="relative z-10 flex h-full w-full max-w-2xl flex-col bg-white shadow-2xl"
          >
            {/* Header: Customer Profile */}
            <div className="flex items-start justify-between gap-4 border-b border-neutral-100 p-6">
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <h2 className="text-xl font-extrabold text-neutral-950">{customer.company}</h2>
                  <select
                    value={customer.status}
                    onChange={(e) =>
                      updateCustomerStatus(customer.id, e.target.value as CustomerStatus)
                    }
                    className="rounded-full border border-neutral-200 bg-[#FEF8E2] px-3 py-1 text-xs font-bold text-neutral-900 outline-none cursor-pointer"
                  >
                    {statuses.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>
                <p className="mt-1 text-sm text-neutral-500">
                  Primary: <strong className="text-neutral-800">{customer.name}</strong> · Owner:{' '}
                  <strong className="text-neutral-800">{customer.accountOwner}</strong>
                </p>
              </div>
              <button
                onClick={onClose}
                aria-label="Close customer profile"
                className="rounded-full p-2 text-neutral-400 hover:bg-neutral-100 hover:text-neutral-950 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Sub-navigation Tabs */}
            <div className="flex gap-1.5 overflow-x-auto border-b border-neutral-100 px-6 py-3">
              {(
                [
                  { id: 'overview', label: 'Profile & Contacts' },
                  { id: 'invoices', label: `Invoices (${customer.invoices.length})` },
                  { id: 'activities', label: `Activities (${customer.activities.length})` },
                  { id: 'timeline', label: `Timeline (${customer.timeline.length})` },
                  { id: 'notes', label: `Notes (${customer.notes.length})` },
                  { id: 'files', label: `Files (${customer.files.length})` },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                    activeTab === tab.id
                      ? 'bg-neutral-950 text-white'
                      : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {activeTab === 'overview' && (
                <>
                  {/* Tags */}
                  <div>
                    <div className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-neutral-500">
                      <Tag className="h-3.5 w-3.5" />
                      Tags
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      {customer.tags.map((t) => (
                        <span
                          key={t}
                          className="inline-flex items-center gap-1.5 rounded-full bg-[#FEF8E2] px-3 py-1 text-xs font-semibold text-neutral-900"
                        >
                          {t}
                          <button
                            onClick={() => removeCustomerTag(customer.id, t)}
                            className="text-neutral-500 hover:text-orange-600 cursor-pointer"
                            aria-label={`Remove ${t}`}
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

                  {/* Company Details & Address */}
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="rounded-2xl border border-neutral-200/80 bg-neutral-50/60 p-4 space-y-2.5">
                      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-neutral-500">
                        <Building2 className="h-3.5 w-3.5 text-orange-500" />
                        Company Details
                      </div>
                      <div className="space-y-1.5 text-xs">
                        <p>
                          <span className="text-neutral-400">Industry: </span>
                          <strong className="text-neutral-900">{customer.industry}</strong>
                        </p>
                        <p>
                          <span className="text-neutral-400">Size: </span>
                          <strong className="text-neutral-900">{customer.companySize}</strong>
                        </p>
                        <p>
                          <span className="text-neutral-400">Tax ID: </span>
                          <strong className="text-neutral-900">{customer.taxId}</strong>
                        </p>
                        <p className="inline-flex items-center gap-1">
                          <Globe className="h-3 w-3 text-neutral-400" />
                          <span className="font-medium text-neutral-800">{customer.website}</span>
                        </p>
                      </div>
                    </div>

                    <div className="rounded-2xl border border-neutral-200/80 bg-neutral-50/60 p-4 space-y-2.5">
                      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-neutral-500">
                        <MapPin className="h-3.5 w-3.5 text-orange-500" />
                        Address
                      </div>
                      <div className="space-y-1 text-xs text-neutral-700">
                        <p className="font-semibold text-neutral-950">{customer.address.street}</p>
                        <p>
                          {customer.address.city}, {customer.address.state}{' '}
                          {customer.address.postalCode}
                        </p>
                        <p className="font-medium text-neutral-900">{customer.address.country}</p>
                      </div>
                    </div>
                  </div>

                  {/* Contact Persons */}
                  <div>
                    <div className="mb-3 flex items-center justify-between">
                      <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-500">
                        Contact Persons ({customer.contacts.length})
                      </h3>
                      <button
                        onClick={() => setShowAddContact(!showAddContact)}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-orange-600 hover:underline cursor-pointer"
                      >
                        <UserPlus className="h-3.5 w-3.5" />
                        Add Contact
                      </button>
                    </div>

                    {showAddContact && (
                      <form
                        onSubmit={handleAddContact}
                        className="mb-4 grid gap-2.5 rounded-2xl border border-neutral-200 bg-neutral-50 p-4 sm:grid-cols-2"
                      >
                        <input
                          required
                          value={contactName}
                          onChange={(e) => setContactName(e.target.value)}
                          placeholder="Full Name"
                          className="rounded-xl border border-neutral-200 bg-white px-3 py-2 text-xs outline-none focus:border-neutral-950"
                        />
                        <input
                          value={contactRole}
                          onChange={(e) => setContactRole(e.target.value)}
                          placeholder="Role / Title"
                          className="rounded-xl border border-neutral-200 bg-white px-3 py-2 text-xs outline-none focus:border-neutral-950"
                        />
                        <input
                          required
                          type="email"
                          value={contactEmail}
                          onChange={(e) => setContactEmail(e.target.value)}
                          placeholder="Email"
                          className="rounded-xl border border-neutral-200 bg-white px-3 py-2 text-xs outline-none focus:border-neutral-950"
                        />
                        <input
                          value={contactPhone}
                          onChange={(e) => setContactPhone(e.target.value)}
                          placeholder="Phone"
                          className="rounded-xl border border-neutral-200 bg-white px-3 py-2 text-xs outline-none focus:border-neutral-950"
                        />
                        <div className="flex justify-end gap-2 sm:col-span-2">
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            onClick={() => setShowAddContact(false)}
                          >
                            Cancel
                          </Button>
                          <Button type="submit" variant="primary" size="sm">
                            Save Contact
                          </Button>
                        </div>
                      </form>
                    )}

                    <div className="space-y-2.5">
                      {customer.contacts.map((cp) => (
                        <div
                          key={cp.id}
                          className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-neutral-100 bg-white p-3.5"
                        >
                          <div>
                            <div className="flex items-center gap-2">
                              <p className="text-sm font-bold text-neutral-950">{cp.name}</p>
                              {cp.isPrimary && <Badge variant="yellow">Primary</Badge>}
                            </div>
                            <p className="text-xs text-neutral-500">{cp.role}</p>
                          </div>
                          <div className="space-y-1 text-right text-xs text-neutral-600">
                            <p className="inline-flex items-center gap-1.5">
                              <Mail className="h-3 w-3 text-neutral-400" />
                              {cp.email}
                            </p>
                            <p className="flex items-center justify-end gap-1.5">
                              <Phone className="h-3 w-3 text-neutral-400" />
                              {cp.phone}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              )}

              {/* Invoices Placeholder Tab */}
              {activeTab === 'invoices' && (
                <div className="space-y-4">
                  <div className="rounded-2xl border border-[#F7D154]/60 bg-[#FEF8E2]/70 p-4 text-xs text-neutral-800">
                    <div className="flex items-center gap-2 font-bold">
                      <Receipt className="h-4 w-4 text-orange-500" />
                      Invoices Placeholder (Phase 1)
                    </div>
                    <p className="mt-1 text-neutral-600">
                      Displays mock invoice records for account reference. No payment gateway or
                      subscription billing is connected in Phase 1.
                    </p>
                  </div>

                  <div className="divide-y divide-neutral-100 rounded-2xl border border-neutral-200/80 bg-white">
                    {customer.invoices.map((inv) => (
                      <div key={inv.id} className="flex items-center justify-between px-4 py-3.5 text-xs">
                        <div>
                          <p className="font-bold text-neutral-950">{inv.invoiceNumber}</p>
                          <p className="text-neutral-500">{inv.date}</p>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="font-extrabold text-neutral-950">
                            ${inv.amount.toLocaleString()}
                          </span>
                          <Badge
                            variant={
                              inv.status === 'Issued'
                                ? 'green'
                                : inv.status === 'Scheduled'
                                ? 'yellow'
                                : 'default'
                            }
                          >
                            {inv.status}
                          </Badge>
                        </div>
                      </div>
                    ))}
                    {customer.invoices.length === 0 && (
                      <p className="py-8 text-center text-xs text-neutral-400">
                        No invoice records yet.
                      </p>
                    )}
                  </div>
                </div>
              )}

              {/* Activities Tab */}
              {activeTab === 'activities' && (
                <div className="space-y-3">
                  {customer.activities.map((act) => (
                    <div
                      key={act.id}
                      className="rounded-2xl border border-neutral-100 bg-neutral-50/70 p-4"
                    >
                      <div className="flex items-center justify-between">
                        <Badge variant="yellow">{act.channel}</Badge>
                        <span className="text-[11px] text-neutral-400">{act.date}</span>
                      </div>
                      <p className="mt-2 text-xs font-medium text-neutral-900">{act.summary}</p>
                      <p className="mt-1 text-[11px] text-neutral-500">Logged by {act.owner}</p>
                    </div>
                  ))}
                  {customer.activities.length === 0 && (
                    <p className="py-8 text-center text-xs text-neutral-400">
                      No activities logged yet.
                    </p>
                  )}
                </div>
              )}

              {/* Timeline Tab */}
              {activeTab === 'timeline' && (
                <div className="space-y-3">
                  {customer.timeline.map((ev) => (
                    <div
                      key={ev.id}
                      className="flex items-start gap-3 rounded-2xl border border-neutral-100 bg-neutral-50/60 p-3.5"
                    >
                      <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white text-orange-500 shadow-xs">
                        <Clock className="h-3.5 w-3.5" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-semibold text-neutral-950">{ev.title}</p>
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
                <div className="space-y-4">
                  <form onSubmit={handleAddNote} className="space-y-2">
                    <textarea
                      rows={3}
                      value={noteInput}
                      onChange={(e) => setNoteInput(e.target.value)}
                      placeholder="Add an internal account note..."
                      className="w-full rounded-2xl border border-neutral-200 p-3 text-sm outline-none focus:border-neutral-950"
                    />
                    <div className="flex justify-end">
                      <Button type="submit" variant="primary" size="sm">
                        <Send className="h-3.5 w-3.5" />
                        Save Note
                      </Button>
                    </div>
                  </form>

                  <div className="space-y-2.5">
                    {customer.notes.map((n) => (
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
                    {customer.notes.length === 0 && (
                      <p className="py-6 text-center text-xs text-neutral-400">
                        No notes recorded yet.
                      </p>
                    )}
                  </div>
                </div>
              )}

              {/* Files Tab */}
              {activeTab === 'files' && (
                <div className="space-y-4">
                  <label className="flex cursor-pointer items-center justify-center gap-2 rounded-2xl border border-dashed border-neutral-300 bg-neutral-50/50 py-5 text-xs font-semibold text-neutral-700 transition hover:border-neutral-950 hover:bg-neutral-50">
                    <Upload className="h-4 w-4 text-orange-500" />
                    <span>Upload Agreement, Brief, or Account File</span>
                    <input type="file" onChange={handleFileUpload} className="hidden" />
                  </label>

                  <div className="space-y-2.5">
                    {customer.files.map((f) => (
                      <div
                        key={f.id}
                        className="flex items-center justify-between gap-3 rounded-2xl border border-neutral-100 bg-white p-3.5"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FEF8E2] text-orange-600">
                            <FileText className="h-4 w-4" />
                          </div>
                          <div className="min-w-0">
                            <p className="truncate text-xs font-bold text-neutral-950">{f.name}</p>
                            <p className="text-[11px] text-neutral-400">
                              {f.size} · {f.uploadedAt}
                            </p>
                          </div>
                        </div>
                        <button
                          onClick={() => removeCustomerFile(customer.id, f.id)}
                          aria-label="Remove file"
                          className="rounded-lg p-1.5 text-neutral-400 hover:bg-orange-50 hover:text-orange-600 cursor-pointer"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    ))}
                    {customer.files.length === 0 && (
                      <p className="py-6 text-center text-xs text-neutral-400">
                        No files uploaded yet.
                      </p>
                    )}
                  </div>
                </div>
              )}
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};
