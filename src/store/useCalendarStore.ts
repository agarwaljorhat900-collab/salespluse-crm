import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type CalendarCategory = 'Meetings' | 'Calls' | 'Follow-ups' | 'Task reminders';

export interface CalendarEventItem {
  id: string;
  title: string;
  category: CalendarCategory;
  start: string;
  end: string;
  attendee: string;
  notes?: string;
}

export const CATEGORY_COLORS: Record<
  CalendarCategory,
  { bg: string; border: string; text: string }
> = {
  Meetings: { bg: '#0A0A0A', border: '#0A0A0A', text: '#FFFFFF' },
  Calls: { bg: '#F7D154', border: '#E5BD38', text: '#0A0A0A' },
  'Follow-ups': { bg: '#F97316', border: '#EA580C', text: '#FFFFFF' },
  'Task reminders': { bg: '#FEF8E2', border: '#F7D154', text: '#0A0A0A' },
};

const initialEvents: CalendarEventItem[] = [
  {
    id: 'evt-1',
    title: 'Proposal Walkthrough — KiteFlow',
    category: 'Meetings',
    start: '2026-12-23T11:00:00',
    end: '2026-12-23T11:45:00',
    attendee: 'Aarav Mehta',
    notes: 'Review 18-seat onboarding timeline.',
  },
  {
    id: 'evt-2',
    title: 'Discovery Call — Apex Hardware',
    category: 'Calls',
    start: '2026-12-23T15:30:00',
    end: '2026-12-23T16:00:00',
    attendee: 'Marcus Vance',
    notes: 'Confirm legal review sign-off.',
  },
  {
    id: 'evt-3',
    title: 'Proposal Follow-up — Solis Interiors',
    category: 'Follow-ups',
    start: '2026-12-24T10:30:00',
    end: '2026-12-24T11:00:00',
    attendee: 'Sofia Alvarez',
  },
  {
    id: 'evt-4',
    title: 'Send WhatsApp Demo Link — Verdant',
    category: 'Task reminders',
    start: '2026-12-24T14:00:00',
    end: '2026-12-24T14:30:00',
    attendee: 'Priya Nair',
  },
  {
    id: 'evt-5',
    title: 'Weekly Pipeline Review',
    category: 'Meetings',
    start: '2026-12-25T10:00:00',
    end: '2026-12-25T11:00:00',
    attendee: 'Sales Team',
  },
  {
    id: 'evt-6',
    title: 'Onboarding Check-in — Lumina Health',
    category: 'Follow-ups',
    start: '2026-12-22T16:00:00',
    end: '2026-12-22T16:30:00',
    attendee: 'Daniel Chen',
  },
];

interface CalendarState {
  events: CalendarEventItem[];
  addEvent: (event: Omit<CalendarEventItem, 'id'>) => void;
  updateEventTime: (id: string, start: string, end: string) => void;
  deleteEvent: (id: string) => void;
}

export const useCalendarStore = create<CalendarState>()(
  persist(
    (set) => ({
      events: initialEvents,

      addEvent: (event) => {
        const newEvent: CalendarEventItem = {
          ...event,
          id: `evt-${Date.now()}`,
        };
        set((state) => ({ events: [...state.events, newEvent] }));
      },

      updateEventTime: (id, start, end) => {
        set((state) => ({
          events: state.events.map((ev) => (ev.id === id ? { ...ev, start, end } : ev)),
        }));
      },

      deleteEvent: (id) => {
        set((state) => ({
          events: state.events.filter((ev) => ev.id !== id),
        }));
      },
    }),
    {
      name: 'salespulse-calendar-storage',
    }
  )
);
