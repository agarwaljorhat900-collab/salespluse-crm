import React from 'react';
import { useForm } from 'react-hook-form';
import type { NewDealInput } from '../../store/useDealStore';
import type { DealStage } from '../../types/deal';
import { Button } from '../ui/Button';
import { Modal } from '../ui/Modal';

const STAGES: DealStage[] = ['New', 'Qualified', 'Proposal', 'Negotiation', 'Won', 'Lost'];

interface DealFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmitDeal: (deal: NewDealInput) => void;
}

export const DealFormModal: React.FC<DealFormModalProps> = ({
  isOpen,
  onClose,
  onSubmitDeal,
}) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<NewDealInput>({
    defaultValues: {
      stage: 'New',
      probability: 25,
      value: 10000,
      owner: 'Riya Sharma',
      expectedCloseDate: 'Jan 15, 2027',
    },
  });

  const handleForm = (data: NewDealInput) => {
    onSubmitDeal(data);
    reset();
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Create New Deal"
      subtitle="Add a deal to your drag-and-drop sales pipeline."
    >
      <form onSubmit={handleSubmit(handleForm)} className="space-y-4">
        <div>
          <label className="mb-1 block text-xs font-semibold text-neutral-600">Deal Title</label>
          <input
            {...register('title', { required: 'Required' })}
            placeholder="e.g. Annual CRM License (20 Seats)"
            className="w-full rounded-xl border border-neutral-200 px-3.5 py-2.5 text-sm outline-none focus:border-neutral-950"
          />
          {errors.title && <span className="text-xs text-orange-600">{errors.title.message}</span>}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-semibold text-neutral-600">Customer</label>
            <input
              {...register('customer', { required: 'Required' })}
              placeholder="e.g. Aarav Mehta"
              className="w-full rounded-xl border border-neutral-200 px-3.5 py-2.5 text-sm outline-none focus:border-neutral-950"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-neutral-600">Company</label>
            <input
              {...register('company', { required: 'Required' })}
              placeholder="e.g. KiteFlow"
              className="w-full rounded-xl border border-neutral-200 px-3.5 py-2.5 text-sm outline-none focus:border-neutral-950"
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label className="mb-1 block text-xs font-semibold text-neutral-600">Value ($)</label>
            <input
              type="number"
              {...register('value', { required: true, min: 0 })}
              className="w-full rounded-xl border border-neutral-200 px-3.5 py-2.5 text-sm outline-none focus:border-neutral-950"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-neutral-600">
              Probability (%)
            </label>
            <input
              type="number"
              {...register('probability', { required: true, min: 0, max: 100 })}
              className="w-full rounded-xl border border-neutral-200 px-3.5 py-2.5 text-sm outline-none focus:border-neutral-950"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-neutral-600">Stage</label>
            <select
              {...register('stage')}
              className="w-full rounded-xl border border-neutral-200 px-3 py-2.5 text-sm outline-none focus:border-neutral-950"
            >
              {STAGES.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-semibold text-neutral-600">
              Expected Close Date
            </label>
            <input
              {...register('expectedCloseDate', { required: true })}
              className="w-full rounded-xl border border-neutral-200 px-3.5 py-2.5 text-sm outline-none focus:border-neutral-950"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-neutral-600">Owner</label>
            <select
              {...register('owner')}
              className="w-full rounded-xl border border-neutral-200 px-3 py-2.5 text-sm outline-none focus:border-neutral-950"
            >
              <option value="Riya Sharma">Riya Sharma</option>
              <option value="Kabir Verma">Kabir Verma</option>
              <option value="Ananya Rao">Ananya Rao</option>
            </select>
          </div>
        </div>

        <div>
          <label className="mb-1 block text-xs font-semibold text-neutral-600">Notes</label>
          <textarea
            rows={2}
            {...register('notes')}
            placeholder="Key next steps or decision-maker notes..."
            className="w-full rounded-xl border border-neutral-200 px-3.5 py-2.5 text-sm outline-none focus:border-neutral-950"
          />
        </div>

        <div className="flex justify-end gap-3 pt-2">
          <Button type="button" variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="primary">
            Add Deal
          </Button>
        </div>
      </form>
    </Modal>
  );
};
