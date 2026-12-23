import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import {
  LEAD_PRIORITIES,
  LEAD_SOURCES,
  LEAD_STAGES,
  TEAM_OWNERS,
} from '../../constants/crm';
import type { LeadFormInput } from '../../store/useCrmStore';
import type { Lead } from '../../types/crm';
import { sanitizeEmail, sanitizeText } from '../../utils/sanitize';
import { Button } from '../ui/Button';
import { Modal } from '../ui/Modal';

interface LeadFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmitLead: (data: LeadFormInput) => void;
  initialLead?: Lead | null;
}

interface LeadFormValues extends Omit<LeadFormInput, 'tags'> {
  tagsText: string;
}

export const LeadFormModal: React.FC<LeadFormModalProps> = ({
  isOpen,
  onClose,
  onSubmitLead,
  initialLead,
}) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<LeadFormValues>({
    defaultValues: {
      name: '',
      company: '',
      email: '',
      phone: '',
      value: 5000,
      stage: 'New',
      priority: 'Medium',
      owner: 'Riya Sharma',
      source: 'Website',
      nextFollowUp: 'Tomorrow, 10:00 AM',
      tagsText: '',
    },
  });

  useEffect(() => {
    if (initialLead) {
      reset({
        name: initialLead.name,
        company: initialLead.company,
        email: initialLead.email,
        phone: initialLead.phone,
        value: initialLead.value,
        stage: initialLead.stage,
        priority: initialLead.priority,
        owner: initialLead.owner,
        source: initialLead.source,
        nextFollowUp: initialLead.nextFollowUp,
        tagsText: initialLead.tags.join(', '),
      });
    } else {
      reset({
        name: '',
        company: '',
        email: '',
        phone: '',
        value: 5000,
        stage: 'New',
        priority: 'Medium',
        owner: 'Riya Sharma',
        source: 'Website',
        nextFollowUp: 'Tomorrow, 10:00 AM',
        tagsText: '',
      });
    }
  }, [initialLead, isOpen, reset]);

  const handleFormSubmit = (values: LeadFormValues) => {
    const tags = values.tagsText
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);

    onSubmitLead({
      name: sanitizeText(values.name),
      company: sanitizeText(values.company),
      email: sanitizeEmail(values.email),
      phone: sanitizeText(values.phone),
      value: Number(values.value) || 0,
      stage: values.stage,
      priority: values.priority,
      owner: values.owner,
      source: values.source,
      nextFollowUp: sanitizeText(values.nextFollowUp),
      tags,
    });
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={initialLead ? 'Edit Lead' : 'Add New Lead'}
      subtitle={
        initialLead
          ? 'Update lead details, status, priority, and assignment.'
          : 'Capture a new lead and assign it to a team member.'
      }
    >
      <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-semibold text-neutral-600">Full Name</label>
            <input
              {...register('name', { required: 'Name is required' })}
              placeholder="e.g. Kabir Sen"
              className="w-full rounded-xl border border-neutral-200 px-3.5 py-2.5 text-sm outline-none focus:border-neutral-950"
            />
            {errors.name && <span className="text-xs text-orange-600">{errors.name.message}</span>}
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-neutral-600">Company</label>
            <input
              {...register('company', { required: 'Company is required' })}
              placeholder="e.g. Nova Retail"
              className="w-full rounded-xl border border-neutral-200 px-3.5 py-2.5 text-sm outline-none focus:border-neutral-950"
            />
            {errors.company && (
              <span className="text-xs text-orange-600">{errors.company.message}</span>
            )}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-semibold text-neutral-600">Email</label>
            <input
              type="email"
              {...register('email', { required: 'Email is required' })}
              placeholder="kabir@novaretail.com"
              className="w-full rounded-xl border border-neutral-200 px-3.5 py-2.5 text-sm outline-none focus:border-neutral-950"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-neutral-600">Phone</label>
            <input
              {...register('phone', { required: 'Phone is required' })}
              placeholder="+91 98111 22334"
              className="w-full rounded-xl border border-neutral-200 px-3.5 py-2.5 text-sm outline-none focus:border-neutral-950"
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label className="mb-1 block text-xs font-semibold text-neutral-600">
              Expected Revenue ($)
            </label>
            <input
              type="number"
              {...register('value', { required: true, min: 0 })}
              className="w-full rounded-xl border border-neutral-200 px-3.5 py-2.5 text-sm outline-none focus:border-neutral-950"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-neutral-600">Status</label>
            <select
              {...register('stage')}
              className="w-full rounded-xl border border-neutral-200 px-3 py-2.5 text-sm outline-none focus:border-neutral-950"
            >
              {LEAD_STAGES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-neutral-600">Priority</label>
            <select
              {...register('priority')}
              className="w-full rounded-xl border border-neutral-200 px-3 py-2.5 text-sm outline-none focus:border-neutral-950"
            >
              {LEAD_PRIORITIES.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-semibold text-neutral-600">Source</label>
            <select
              {...register('source')}
              className="w-full rounded-xl border border-neutral-200 px-3 py-2.5 text-sm outline-none focus:border-neutral-950"
            >
              {LEAD_SOURCES.map((src) => (
                <option key={src} value={src}>
                  {src}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-neutral-600">
              Lead Assignment
            </label>
            <select
              {...register('owner')}
              className="w-full rounded-xl border border-neutral-200 px-3 py-2.5 text-sm outline-none focus:border-neutral-950"
            >
              {TEAM_OWNERS.map((owner) => (
                <option key={owner} value={owner}>
                  {owner}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-semibold text-neutral-600">
              Next Follow-up
            </label>
            <input
              {...register('nextFollowUp', { required: true })}
              className="w-full rounded-xl border border-neutral-200 px-3.5 py-2.5 text-sm outline-none focus:border-neutral-950"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-neutral-600">
              Tags (comma separated)
            </label>
            <input
              {...register('tagsText')}
              placeholder="Hot, Enterprise, Q4"
              className="w-full rounded-xl border border-neutral-200 px-3.5 py-2.5 text-sm outline-none focus:border-neutral-950"
            />
          </div>
        </div>

        <div className="flex justify-end gap-3 pt-2">
          <Button type="button" variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="primary">
            {initialLead ? 'Save Changes' : 'Create Lead'}
          </Button>
        </div>
      </form>
    </Modal>
  );
};
