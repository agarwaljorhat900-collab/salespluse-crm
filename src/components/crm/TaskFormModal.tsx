import React from 'react';
import { useForm } from 'react-hook-form';
import { TASK_PRIORITIES, TASK_STATUSES, TASK_TYPES } from '../../constants/crm';
import type { TaskReminder } from '../../types/crm';
import { Button } from '../ui/Button';
import { Modal } from '../ui/Modal';

interface TaskFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreateTask: (task: Omit<TaskReminder, 'id' | 'completed'>) => void;
}

type NewTaskValues = Omit<TaskReminder, 'id' | 'completed'>;

export const TaskFormModal: React.FC<TaskFormModalProps> = ({
  isOpen,
  onClose,
  onCreateTask,
}) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<NewTaskValues>({
    defaultValues: {
      dueDate: '2026-12-23',
      dueTime: '05:00 PM',
      type: 'Call',
      status: 'Pending',
      priority: 'High',
    },
  });

  const handleForm = (data: NewTaskValues) => {
    onCreateTask(data);
    reset();
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="New Task / Reminder"
      subtitle="Schedule a call, meeting, email, WhatsApp follow-up, or reminder."
    >
      <form onSubmit={handleSubmit(handleForm)} className="space-y-4">
        <div>
          <label className="mb-1 block text-xs font-semibold text-neutral-600">Task Title</label>
          <input
            {...register('title', { required: 'Title is required' })}
            placeholder="e.g. Call Aarav about pricing deck"
            className="w-full rounded-xl border border-neutral-200 px-3.5 py-2.5 text-sm outline-none focus:border-neutral-950"
          />
          {errors.title && <span className="text-xs text-orange-600">{errors.title.message}</span>}
        </div>

        <div>
          <label className="mb-1 block text-xs font-semibold text-neutral-600">
            Related Lead / Customer
          </label>
          <input
            {...register('leadName', { required: 'Lead or customer name is required' })}
            placeholder="e.g. Aarav Mehta — KiteFlow"
            className="w-full rounded-xl border border-neutral-200 px-3.5 py-2.5 text-sm outline-none focus:border-neutral-950"
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label className="mb-1 block text-xs font-semibold text-neutral-600">Task Type</label>
            <select
              {...register('type')}
              className="w-full rounded-xl border border-neutral-200 px-3 py-2.5 text-sm outline-none focus:border-neutral-950"
            >
              {TASK_TYPES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-neutral-600">Status</label>
            <select
              {...register('status')}
              className="w-full rounded-xl border border-neutral-200 px-3 py-2.5 text-sm outline-none focus:border-neutral-950"
            >
              {TASK_STATUSES.map((st) => (
                <option key={st} value={st}>
                  {st}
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
              {TASK_PRIORITIES.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-semibold text-neutral-600">Due Date</label>
            <input
              type="date"
              {...register('dueDate', { required: true })}
              className="w-full rounded-xl border border-neutral-200 px-3.5 py-2.5 text-sm outline-none focus:border-neutral-950"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-neutral-600">Due Time</label>
            <input
              {...register('dueTime', { required: true })}
              placeholder="04:00 PM"
              className="w-full rounded-xl border border-neutral-200 px-3.5 py-2.5 text-sm outline-none focus:border-neutral-950"
            />
          </div>
        </div>

        <div>
          <label className="mb-1 block text-xs font-semibold text-neutral-600">Notes</label>
          <textarea
            rows={2}
            {...register('notes')}
            placeholder="Optional context or agenda..."
            className="w-full rounded-xl border border-neutral-200 px-3.5 py-2.5 text-sm outline-none focus:border-neutral-950"
          />
        </div>

        <div className="flex justify-end gap-3 pt-2">
          <Button type="button" variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="primary">
            Create Task
          </Button>
        </div>
      </form>
    </Modal>
  );
};
