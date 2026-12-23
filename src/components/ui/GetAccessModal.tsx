import React from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import { useCrmStore } from '../../store/useCrmStore';
import { Button } from './Button';
import { Modal } from './Modal';

interface GetAccessModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface AccessFormValues {
  name: string;
  company: string;
  email: string;
}

export const GetAccessModal: React.FC<GetAccessModalProps> = ({ isOpen, onClose }) => {
  const navigate = useNavigate();
  const setUser = useCrmStore((s) => s.setUser);
  const user = useCrmStore((s) => s.user);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<AccessFormValues>({
    defaultValues: {
      name: user?.name || '',
      company: user?.company || '',
      email: user?.email || '',
    },
  });

  const onSubmit = (data: AccessFormValues) => {
    setUser(data);
    onClose();
    navigate('/app');
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Get Instant Access"
      subtitle="Launch your SalesPulse CRM workspace immediately with pre-loaded demo data."
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-neutral-500">
            Your Name
          </label>
          <input
            {...register('name', { required: 'Please enter your name' })}
            placeholder="e.g. Riya Sharma"
            className="w-full rounded-2xl border border-neutral-200 bg-neutral-50/50 px-4 py-3 text-sm text-neutral-950 outline-none transition focus:border-neutral-950 focus:bg-white"
          />
          {errors.name && <p className="mt-1 text-xs text-orange-600">{errors.name.message}</p>}
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-neutral-500">
            Company / Team
          </label>
          <input
            {...register('company', { required: 'Please enter your company name' })}
            placeholder="e.g. KiteFlow Logistics"
            className="w-full rounded-2xl border border-neutral-200 bg-neutral-50/50 px-4 py-3 text-sm text-neutral-950 outline-none transition focus:border-neutral-950 focus:bg-white"
          />
          {errors.company && (
            <p className="mt-1 text-xs text-orange-600">{errors.company.message}</p>
          )}
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-neutral-500">
            Work Email
          </label>
          <input
            type="email"
            {...register('email', {
              required: 'Please enter a valid work email',
              pattern: { value: /^\S+@\S+$/i, message: 'Invalid email format' },
            })}
            placeholder="riya@company.com"
            className="w-full rounded-2xl border border-neutral-200 bg-neutral-50/50 px-4 py-3 text-sm text-neutral-950 outline-none transition focus:border-neutral-950 focus:bg-white"
          />
          {errors.email && <p className="mt-1 text-xs text-orange-600">{errors.email.message}</p>}
        </div>

        <div className="rounded-2xl bg-[#FEF8E2] p-3.5 text-xs text-neutral-800 flex items-center gap-2.5">
          <Sparkles className="h-4 w-4 shrink-0 text-orange-500" />
          <span>Phase 1 local workspace: no credit card, no subscriptions, instant access.</span>
        </div>

        <div className="pt-2 flex items-center justify-end gap-3">
          <Button type="button" variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="primary" size="md">
            Launch Workspace
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </form>
    </Modal>
  );
};
