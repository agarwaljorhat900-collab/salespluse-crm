import React, { type ComponentRef, useMemo, useRef, useState } from 'react';
import FullCalendar, {
  type EventClickInfo,
  type EventDropInfo,
} from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/react/daygrid';
import interactionPlugin from '@fullcalendar/react/interaction';
import listPlugin from '@fullcalendar/react/list';
import timeGridPlugin from '@fullcalendar/react/timegrid';
import { CalendarDays, Plus, Trash2 } from 'lucide-react';
import {
  CATEGORY_COLORS,
  type CalendarCategory,
  type CalendarEventItem,
  useCalendarStore,
} from '../../store/useCalendarStore';
import { useCrmStore } from '../../store/useCrmStore';
import { CalendarEventModal } from '../../components/crm/CalendarEventModal';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Modal } from '../../components/ui/Modal';

const CATEGORIES: CalendarCategory[] = ['Meetings', 'Calls', 'Follow-ups', 'Task reminders'];

export const CalendarPage: React.FC = () => {
  const calendarRef = useRef<ComponentRef<typeof FullCalendar> | null>(null);
  const events = useCalendarStore((s) => s.events);
  const tasks = useCrmStore((s) => s.tasks);
  const addEvent = useCalendarStore((s) => s.addEvent);
  const updateEventTime = useCalendarStore((s) => s.updateEventTime);
  const deleteEvent = useCalendarStore((s) => s.deleteEvent);

  const [activeView, setActiveView] = useState<'dayGridMonth' | 'timeGridWeek' | 'timeGridDay'>(
    'dayGridMonth'
  );
  const [categoryFilter, setCategoryFilter] = useState<'All' | CalendarCategory>('All');
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [clickedDate, setClickedDate] = useState('2026-12-23');
  const [selectedEvent, setSelectedEvent] = useState<CalendarEventItem | null>(null);

  const syncedEvents = useMemo<CalendarEventItem[]>(() => {
    const taskEvents: CalendarEventItem[] = tasks
      .filter((t) => /^\d{4}-\d{2}-\d{2}$/.test(t.dueDate))
      .map((t) => {
        const category: CalendarCategory =
          t.type === 'Call'
            ? 'Calls'
            : t.type === 'Meeting'
            ? 'Meetings'
            : 'Task reminders';
        return {
          id: `task-sync-${t.id}`,
          title: `[Task] ${t.title}`,
          category,
          start: `${t.dueDate}T10:00:00`,
          end: `${t.dueDate}T10:30:00`,
          attendee: t.leadName,
          notes: t.notes || `Synced from Task (${t.status})`,
        };
      });
    return [...events, ...taskEvents];
  }, [events, tasks]);

  const filteredEvents = useMemo(() => {
    return syncedEvents
      .filter((ev) => categoryFilter === 'All' || ev.category === categoryFilter)
      .map((ev) => {
        const colors = CATEGORY_COLORS[ev.category];
        return {
          id: ev.id,
          title: ev.title,
          start: ev.start,
          end: ev.end,
          backgroundColor: colors.bg,
          borderColor: colors.border,
          textColor: colors.text,
          extendedProps: ev,
        };
      });
  }, [syncedEvents, categoryFilter]);

  const switchView = (view: 'dayGridMonth' | 'timeGridWeek' | 'timeGridDay') => {
    setActiveView(view);
    const api = calendarRef.current?.getApi();
    if (api) api.changeView(view);
  };

  const handleDateClick = (arg: { dateStr: string }) => {
    setClickedDate(arg.dateStr.slice(0, 10));
    setAddModalOpen(true);
  };

  const handleEventDrop = (info: EventDropInfo) => {
    const start = info.event.startStr;
    const end = info.event.endStr || info.event.startStr;
    updateEventTime(info.event.id, start, end);
  };

  const handleEventResize = (info: {
    event: { id: string; startStr: string; endStr: string };
  }) => {
    const start = info.event.startStr;
    const end = info.event.endStr || info.event.startStr;
    updateEventTime(info.event.id, start, end);
  };

  const handleEventClick = (info: EventClickInfo) => {
    const item = info.event.extendedProps as CalendarEventItem;
    setSelectedEvent(item);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-neutral-950 sm:text-3xl">
            Calendar
          </h1>
          <p className="mt-1 text-sm text-neutral-500">
            Drag and drop meetings, calls, follow-ups, and task reminders across Monthly, Weekly,
            and Daily views.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {/* View Switcher */}
          <div className="inline-flex rounded-full border border-neutral-200 bg-white p-1">
            {(
              [
                { id: 'dayGridMonth', label: 'Monthly' },
                { id: 'timeGridWeek', label: 'Weekly' },
                { id: 'timeGridDay', label: 'Daily' },
              ] as const
            ).map((v) => (
              <button
                key={v.id}
                onClick={() => switchView(v.id)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                  activeView === v.id
                    ? 'bg-neutral-950 text-white'
                    : 'text-neutral-600 hover:text-neutral-950'
                }`}
              >
                {v.label}
              </button>
            ))}
          </div>

          <Button
            variant="primary"
            size="md"
            onClick={() => {
              setClickedDate('2026-12-23');
              setAddModalOpen(true);
            }}
          >
            <Plus className="h-4 w-4" />
            Schedule Event
          </Button>
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap items-center gap-2">
        <button
          onClick={() => setCategoryFilter('All')}
          className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
            categoryFilter === 'All'
              ? 'bg-neutral-950 text-white'
              : 'border border-neutral-200 bg-white text-neutral-600 hover:bg-neutral-50'
          }`}
        >
          All ({events.length})
        </button>

        {CATEGORIES.map((cat) => {
          const colors = CATEGORY_COLORS[cat];
          const count = events.filter((e) => e.category === cat).length;
          const active = categoryFilter === cat;
          return (
            <button
              key={cat}
              onClick={() => setCategoryFilter(cat)}
              className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                active
                  ? 'bg-neutral-950 text-white'
                  : 'border border-neutral-200 bg-white text-neutral-700 hover:bg-neutral-50'
              }`}
            >
              <span
                className="h-2.5 w-2.5 rounded-full border"
                style={{ backgroundColor: colors.bg, borderColor: colors.border }}
              />
              {cat} ({count})
            </button>
          );
        })}
      </div>

      {/* FullCalendar Container */}
      <Card className="p-4 sm:p-6 overflow-x-auto">
        <div className="min-w-[640px]">
          <FullCalendar
            ref={calendarRef}
            plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin, listPlugin]}
            initialView={activeView}
            initialDate="2026-12-23"
            headerToolbar={{
              left: 'prev,next today',
              center: 'title',
              right: '',
            }}
            events={filteredEvents}
            editable={true}
            selectable={true}
            dayMaxEvents={3}
            height="auto"
            dateClick={handleDateClick}
            eventDrop={handleEventDrop}
            eventResize={handleEventResize}
            eventClick={handleEventClick}
          />
        </div>
      </Card>

      {/* Add Event Modal */}
      <CalendarEventModal
        isOpen={addModalOpen}
        onClose={() => setAddModalOpen(false)}
        defaultDate={clickedDate}
        onSave={addEvent}
      />

      {/* Event Details Modal */}
      <Modal
        isOpen={Boolean(selectedEvent)}
        onClose={() => setSelectedEvent(null)}
        title={selectedEvent?.title || 'Event Details'}
        subtitle={selectedEvent ? `${selectedEvent.category} · ${selectedEvent.attendee}` : ''}
      >
        {selectedEvent && (
          <div className="space-y-4 text-sm">
            <div className="flex items-center justify-between rounded-2xl bg-neutral-50 p-4">
              <div className="flex items-center gap-2.5">
                <CalendarDays className="h-4 w-4 text-orange-500" />
                <span className="text-xs font-semibold text-neutral-800">
                  {selectedEvent.start.replace('T', ' · ').slice(0, 18)}
                </span>
              </div>
              <Badge variant="yellow">{selectedEvent.category}</Badge>
            </div>

            {selectedEvent.notes && (
              <p className="rounded-2xl border border-neutral-100 p-3.5 text-xs leading-relaxed text-neutral-600">
                {selectedEvent.notes}
              </p>
            )}

            <div className="flex justify-between pt-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  deleteEvent(selectedEvent.id);
                  setSelectedEvent(null);
                }}
                className="text-orange-600 border-orange-200 hover:bg-orange-50"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Delete Event
              </Button>
              <Button variant="primary" size="sm" onClick={() => setSelectedEvent(null)}>
                Done
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};
