import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import type { CalendarCategory } from '../../store/useCalendarStore';
import { Button } from '../ui/Button';
import { Modal } from '../ui/Modal';

const CATEGORIES: CalendarCategory[] = ['Meetings', 'Calls', 'Follow-ups', 'Task reminders'];

interface CalendarEventFormValues {
  title: string;
  category: CalendarCategory;
  date: string;
  startTime: string;
  endTime: string;
  attendee: string;
  notes: string;
}

interface CalendarEventModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultDate?: string;
  onSave: (event: {
    title: string;
    category: CalendarCategory;
    start: string;
    end: string;
    attendee: string;
    notes?: string;
  }) => void;
}

export const CalendarEventModal: React.FC<CalendarEventModalProps> = ({
  isOpen,
  onClose,
  defaultDate = '2026-12-23',
  onSave,
}) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CalendarEventFormValues>({
    defaultValues: {
      title: '',
      category: 'Meetings',
      date: defaultDate,
      startTime: '11:00',
      endTime: '11:30',
      attendee: '',
      notes: '',
    },
  });

  useEffect(() => {
    if (isOpen) {
      reset({
        title: '',
        category: 'Meetings',
        date: defaultDate,
        startTime: '11:00',
        endTime: '11:30',
        attendee: '',
        notes: '',
      });
    }
  }, [isOpen, defaultDate, reset]);

  const handleForm = (data: CalendarEventFormValues) => {
    onSave({
      title: data.title,
      category: data.category,
      start: `${data.date}T${data.startTime}:00`,
      end: `${data.date}T${data.endTime}:00`,
      attendee: data.attendee || 'Lead Contact',
      notes: data.notes,
    });
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Schedule Event"
      subtitle="Add a meeting, call, follow-up, or task reminder to your calendar."
    >
      <form onSubmit={handleSubmit(handleForm)} className="space-y-4">
        <div>
          <label className="mb-1 block text-xs font-semibold text-neutral-600">Title</label>
          <input
            {...register('title', { required: 'Title is required' })}
            placeholder="e.g. Demo Call — KiteFlow"
            className="w-full rounded-xl border border-neutral-200 px-3.5 py-2.5 text-sm outline-none focus:border-neutral-950"
          />
          {errors.title && <span className="text-xs text-orange-600">{errors.title.message}</span>}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-semibold text-neutral-600">Category</label>
            <select
              {...register('category')}
              className="w-full rounded-xl border border-neutral-200 px-3 py-2.5 text-sm outline-none focus:border-neutral-950"
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-neutral-600">Attendee</label>
            <input
              {...register('attendee')}
              placeholder="e.g. Aarav Mehta"
              className="w-full rounded-xl border border-neutral-200 px-3.5 py-2.5 text-sm outline-none focus:border-neutral-950"
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label className="mb-1 block text-xs font-semibold text-neutral-600">Date</label>
            <input
              type="date"
              {...register('date', { required: true })}
              className="w-full rounded-xl border border-neutral-200 px-3 py-2.5 text-sm outline-none focus:border-neutral-950"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-neutral-600">Start</label>
            <input
              type="time"
              {...register('startTime', { required: true })}
              className="w-full rounded-xl border border-neutral-200 px-3 py-2.5 text-sm outline-none focus:border-neutral-950"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-neutral-600">End</label>
            <input
              type="time"
              {...register('endTime', { required: true })}
              className="w-full rounded-xl border border-neutral-200 px-3 py-2.5 text-sm outline-none focus:border-neutral-950"
            />
          </div>
        </div>

        <div>
          <label className="mb-1 block text-xs font-semibold text-neutral-600">Notes</label>
          <textarea
            rows={2}
            {...register('notes')}
            placeholder="Agenda or follow-up details..."
            className="w-full rounded-xl border border-neutral-200 px-3.5 py-2.5 text-sm outline-none focus:border-neutral-950"
          />
        </div>

        <div className="flex justify-end gap-3 pt-2">
          <Button type="button" variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="primary">
            Add to Calendar
          </Button>
        </div>
      </form>
    </Modal>
  );
};
