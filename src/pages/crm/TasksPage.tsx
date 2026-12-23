import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  Bell,
  CalendarDays,
  CheckCircle2,
  Circle,
  Clock,
  Kanban,
  LayoutList,
  Mail,
  MessageCircle,
  PhoneCall,
  Plus,
  Table2,
  Trash2,
  Users,
} from 'lucide-react';
import { useCrmStore } from '../../store/useCrmStore';
import type { TaskPriority, TaskStatus, TaskType } from '../../types/crm';
import { TASK_PRIORITIES, TASK_STATUSES, TASK_TYPES } from '../../constants/crm';
import { TaskFormModal } from '../../components/crm/TaskFormModal';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';

const TODAY_DATE = '2026-12-23';

export const TasksPage: React.FC = () => {
  const tasks = useCrmStore((s) => s.tasks);
  const addTask = useCrmStore((s) => s.addTask);
  const toggleTask = useCrmStore((s) => s.toggleTask);
  const updateTaskStatus = useCrmStore((s) => s.updateTaskStatus);
  const deleteTask = useCrmStore((s) => s.deleteTask);

  const [viewMode, setViewMode] = useState<'table' | 'kanban' | 'calendar' | 'planner'>('table');
  const [typeFilter, setTypeFilter] = useState<'All' | TaskType>('All');
  const [statusFilter, setStatusFilter] = useState<'All' | TaskStatus>('All');
  const [priorityFilter, setPriorityFilter] = useState<'All' | TaskPriority>('All');
  const [modalOpen, setModalOpen] = useState(false);
  const [draggedTaskId, setDraggedTaskId] = useState<string | null>(null);

  const filteredTasks = useMemo(() => {
    return tasks.filter((t) => {
      if (typeFilter !== 'All' && t.type !== typeFilter) return false;
      if (statusFilter !== 'All' && t.status !== statusFilter) return false;
      if (priorityFilter !== 'All' && t.priority !== priorityFilter) return false;
      return true;
    });
  }, [tasks, typeFilter, statusFilter, priorityFilter]);

  const todaysTasks = useMemo(
    () => filteredTasks.filter((t) => t.dueDate === TODAY_DATE),
    [filteredTasks]
  );

  const upcomingTasks = useMemo(
    () => filteredTasks.filter((t) => t.dueDate > TODAY_DATE && t.status !== 'Completed'),
    [filteredTasks]
  );

  const overdueCount = useMemo(
    () => tasks.filter((t) => t.status === 'Overdue').length,
    [tasks]
  );

  const dueTodayCount = useMemo(
    () => tasks.filter((t) => t.dueDate === TODAY_DATE && t.status !== 'Completed').length,
    [tasks]
  );

  const typeIcon = (type: TaskType) => {
    switch (type) {
      case 'Call':
        return <PhoneCall className="h-3.5 w-3.5 text-neutral-900" />;
      case 'Meeting':
        return <Users className="h-3.5 w-3.5 text-orange-600" />;
      case 'Email':
        return <Mail className="h-3.5 w-3.5 text-neutral-700" />;
      case 'WhatsApp':
        return <MessageCircle className="h-3.5 w-3.5 text-emerald-600" />;
      case 'Reminder':
        return <Bell className="h-3.5 w-3.5 text-orange-500" />;
    }
  };

  const calendarDays = useMemo(() => {
    const uniqueDates = Array.from(new Set(filteredTasks.map((t) => t.dueDate))).sort();
    return uniqueDates.map((date) => ({
      date,
      items: filteredTasks.filter((t) => t.dueDate === date),
    }));
  }, [filteredTasks]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-neutral-950 sm:text-3xl">
            Task Management
          </h1>
          <p className="mt-1 text-sm text-neutral-500">
            Organize calls, meetings, emails, WhatsApp follow-ups, and reminders.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="inline-flex rounded-full border border-neutral-200 bg-white p-1">
            {(
              [
                { id: 'table', label: 'Table', icon: Table2 },
                { id: 'kanban', label: 'Kanban', icon: Kanban },
                { id: 'calendar', label: 'Calendar', icon: CalendarDays },
                { id: 'planner', label: 'Daily Planner', icon: LayoutList },
              ] as const
            ).map((v) => {
              const Icon = v.icon;
              return (
                <button
                  key={v.id}
                  onClick={() => setViewMode(v.id)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                    viewMode === v.id
                      ? 'bg-neutral-950 text-white'
                      : 'text-neutral-600 hover:text-neutral-950'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">{v.label}</span>
                </button>
              );
            })}
          </div>

          <Button variant="primary" size="md" onClick={() => setModalOpen(true)}>
            <Plus className="h-4 w-4" />
            Add Task
          </Button>
        </div>
      </div>

      {/* Notifications Strip */}
      {(overdueCount > 0 || dueTodayCount > 0) && (
        <div className="grid gap-3 sm:grid-cols-2">
          {dueTodayCount > 0 && (
            <div className="flex items-center gap-3 rounded-2xl border border-[#F7D154]/70 bg-[#FEF8E2]/80 px-4 py-3 text-xs">
              <Bell className="h-4 w-4 shrink-0 text-orange-600" />
              <span className="font-semibold text-neutral-900">
                Reminder: You have {dueTodayCount} task{dueTodayCount > 1 ? 's' : ''} scheduled for
                today ({TODAY_DATE}).
              </span>
            </div>
          )}
          {overdueCount > 0 && (
            <div className="flex items-center gap-3 rounded-2xl border border-orange-200 bg-orange-50 px-4 py-3 text-xs">
              <AlertTriangle className="h-4 w-4 shrink-0 text-orange-600" />
              <span className="font-semibold text-orange-800">
                Attention: {overdueCount} overdue task{overdueCount > 1 ? 's' : ''} need immediate
                follow-up.
              </span>
            </div>
          )}
        </div>
      )}

      {/* Filters */}
      <Card className="p-4">
        <div className="grid gap-3 sm:grid-cols-3">
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value as 'All' | TaskType)}
            className="rounded-full border border-neutral-200 bg-white px-4 py-2 text-xs font-semibold text-neutral-700 outline-none focus:border-neutral-950 cursor-pointer"
          >
            <option value="All">All Task Types</option>
            {TASK_TYPES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as 'All' | TaskStatus)}
            className="rounded-full border border-neutral-200 bg-white px-4 py-2 text-xs font-semibold text-neutral-700 outline-none focus:border-neutral-950 cursor-pointer"
          >
            <option value="All">All Statuses</option>
            {TASK_STATUSES.map((st) => (
              <option key={st} value={st}>
                {st}
              </option>
            ))}
          </select>

          <select
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value as 'All' | TaskPriority)}
            className="rounded-full border border-neutral-200 bg-white px-4 py-2 text-xs font-semibold text-neutral-700 outline-none focus:border-neutral-950 cursor-pointer"
          >
            <option value="All">All Priorities</option>
            {TASK_PRIORITIES.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
        </div>
      </Card>

      {/* TABLE VIEW */}
      {viewMode === 'table' && (
        <Card className="p-0 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-neutral-100 bg-neutral-50/70 text-xs font-semibold uppercase tracking-wider text-neutral-500">
                <tr>
                  <th className="px-5 py-3.5">Task</th>
                  <th className="px-5 py-3.5">Type</th>
                  <th className="px-5 py-3.5">Due</th>
                  <th className="px-5 py-3.5">Status</th>
                  <th className="px-5 py-3.5">Priority</th>
                  <th className="px-5 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100">
                {filteredTasks.map((task) => (
                  <tr key={task.id} className="hover:bg-neutral-50/60">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => toggleTask(task.id)}
                          aria-label="Toggle task completion"
                          className="text-neutral-400 hover:text-orange-500 cursor-pointer"
                        >
                          {task.status === 'Completed' ? (
                            <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                          ) : (
                            <Circle className="h-5 w-5" />
                          )}
                        </button>
                        <div>
                          <p
                            className={`font-semibold ${
                              task.status === 'Completed'
                                ? 'text-neutral-400 line-through'
                                : 'text-neutral-950'
                            }`}
                          >
                            {task.title}
                          </p>
                          <p className="text-xs text-neutral-500">{task.leadName}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4 whitespace-nowrap">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-neutral-100 px-2.5 py-1 text-xs font-semibold text-neutral-800">
                        {typeIcon(task.type)}
                        {task.type}
                      </span>
                    </td>
                    <td className="px-5 py-4 whitespace-nowrap text-xs text-neutral-700">
                      {task.dueDate} · {task.dueTime}
                    </td>
                    <td className="px-5 py-4 whitespace-nowrap">
                      <select
                        value={task.status}
                        onChange={(e) => updateTaskStatus(task.id, e.target.value as TaskStatus)}
                        className="rounded-full border border-neutral-200 bg-white px-3 py-1 text-xs font-semibold text-neutral-900 outline-none cursor-pointer"
                      >
                        {TASK_STATUSES.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="px-5 py-4 whitespace-nowrap">
                      <Badge
                        variant={
                          task.priority === 'High'
                            ? 'orange'
                            : task.priority === 'Medium'
                            ? 'yellow'
                            : 'default'
                        }
                      >
                        {task.priority}
                      </Badge>
                    </td>
                    <td className="px-5 py-4 text-right whitespace-nowrap">
                      <button
                        onClick={() => deleteTask(task.id)}
                        aria-label="Delete task"
                        className="rounded-lg p-1.5 text-neutral-400 hover:bg-orange-50 hover:text-orange-600 cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {filteredTasks.length === 0 && (
              <div className="py-12 text-center text-sm text-neutral-500">
                No tasks match your filters.
              </div>
            )}
          </div>
        </Card>
      )}

      {/* KANBAN VIEW */}
      {viewMode === 'kanban' && (
        <div className="grid gap-4 md:grid-cols-3">
          {TASK_STATUSES.map((status) => {
            const colTasks = filteredTasks.filter((t) => t.status === status);
            return (
              <div
                key={status}
                onDragOver={(e) => e.preventDefault()}
                onDrop={() => {
                  if (draggedTaskId) {
                    updateTaskStatus(draggedTaskId, status);
                    setDraggedTaskId(null);
                  }
                }}
                className="rounded-3xl border border-neutral-200/80 bg-neutral-100/60 p-4"
              >
                <div className="mb-4 flex items-center justify-between">
                  <h2 className="text-sm font-bold text-neutral-950">{status}</h2>
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-xs font-bold text-neutral-900 shadow-xs">
                    {colTasks.length}
                  </span>
                </div>

                <div className="space-y-3">
                  {colTasks.map((task) => (
                    <div
                      key={task.id}
                      draggable
                      onDragStart={() => setDraggedTaskId(task.id)}
                      className="cursor-grab rounded-2xl border border-neutral-200/80 bg-white p-4 shadow-xs"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-neutral-100 px-2.5 py-0.5 text-[11px] font-semibold text-neutral-800">
                          {typeIcon(task.type)}
                          {task.type}
                        </span>
                        <Badge
                          variant={
                            task.priority === 'High'
                              ? 'orange'
                              : task.priority === 'Medium'
                              ? 'yellow'
                              : 'default'
                          }
                          className="px-2 py-0.5 text-[10px]"
                        >
                          {task.priority}
                        </Badge>
                      </div>
                      <p className="mt-2.5 text-sm font-bold text-neutral-950">{task.title}</p>
                      <p className="mt-0.5 text-xs text-neutral-500">{task.leadName}</p>
                      <div className="mt-3 flex items-center justify-between border-t border-neutral-100 pt-2.5 text-[11px] text-neutral-500">
                        <span className="inline-flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {task.dueDate} · {task.dueTime}
                        </span>
                      </div>
                    </div>
                  ))}
                  {colTasks.length === 0 && (
                    <div className="rounded-2xl border border-dashed border-neutral-300 py-8 text-center text-xs text-neutral-400">
                      Drop task here
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* CALENDAR VIEW */}
      {viewMode === 'calendar' && (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {calendarDays.map((day) => (
            <Card key={day.date} className="p-5">
              <div className="mb-4 flex items-center justify-between border-b border-neutral-100 pb-3">
                <div className="flex items-center gap-2">
                  <CalendarDays className="h-4 w-4 text-orange-500" />
                  <h2 className="text-sm font-bold text-neutral-950">
                    {day.date === TODAY_DATE ? `Today (${day.date})` : day.date}
                  </h2>
                </div>
                <Badge variant="yellow">{day.items.length} tasks</Badge>
              </div>
              <div className="space-y-2.5">
                {day.items.map((task) => (
                  <div
                    key={task.id}
                    className="flex items-start justify-between gap-2 rounded-2xl border border-neutral-100 bg-neutral-50/70 p-3"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-xs font-bold text-neutral-950">{task.title}</p>
                      <p className="truncate text-[11px] text-neutral-500">
                        {task.type} · {task.dueTime}
                      </p>
                    </div>
                    <Badge
                      variant={
                        task.status === 'Completed'
                          ? 'green'
                          : task.status === 'Overdue'
                          ? 'orange'
                          : 'default'
                      }
                      className="px-2 py-0.5 text-[10px]"
                    >
                      {task.status}
                    </Badge>
                  </div>
                ))}
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* DAILY PLANNER VIEW: Today's Tasks & Upcoming Tasks */}
      {viewMode === 'planner' && (
        <div className="grid gap-6 lg:grid-cols-2">
          <Card className="p-6">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h2 className="text-base font-bold text-neutral-950">Today&apos;s Tasks</h2>
                <p className="text-xs text-neutral-500">Scheduled for {TODAY_DATE}</p>
              </div>
              <Badge variant="yellow">{todaysTasks.length} Today</Badge>
            </div>
            <div className="space-y-3">
              {todaysTasks.map((task) => (
                <div
                  key={task.id}
                  className="flex items-center justify-between gap-3 rounded-2xl border border-neutral-100 bg-neutral-50/70 p-4"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <button
                      onClick={() => toggleTask(task.id)}
                      className="text-neutral-400 hover:text-orange-500 cursor-pointer"
                    >
                      {task.status === 'Completed' ? (
                        <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                      ) : (
                        <Circle className="h-5 w-5" />
                      )}
                    </button>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold text-neutral-950">{task.title}</p>
                      <p className="truncate text-xs text-neutral-500">
                        {task.type} · {task.dueTime} · {task.leadName}
                      </p>
                    </div>
                  </div>
                  <Badge variant={task.priority === 'High' ? 'orange' : 'yellow'}>
                    {task.priority}
                  </Badge>
                </div>
              ))}
              {todaysTasks.length === 0 && (
                <p className="py-8 text-center text-xs text-neutral-400">
                  No tasks scheduled for today.
                </p>
              )}
            </div>
          </Card>

          <Card className="p-6">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h2 className="text-base font-bold text-neutral-950">Upcoming Tasks</h2>
                <p className="text-xs text-neutral-500">Scheduled after {TODAY_DATE}</p>
              </div>
              <Badge variant="default">{upcomingTasks.length} Upcoming</Badge>
            </div>
            <div className="space-y-3">
              {upcomingTasks.map((task) => (
                <div
                  key={task.id}
                  className="flex items-center justify-between gap-3 rounded-2xl border border-neutral-100 bg-neutral-50/70 p-4"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-neutral-950">{task.title}</p>
                    <p className="truncate text-xs text-neutral-500">
                      {task.dueDate} · {task.dueTime} · {task.leadName}
                    </p>
                  </div>
                  <Badge variant="default">{task.type}</Badge>
                </div>
              ))}
              {upcomingTasks.length === 0 && (
                <p className="py-8 text-center text-xs text-neutral-400">
                  No upcoming tasks queued.
                </p>
              )}
            </div>
          </Card>
        </div>
      )}

      <TaskFormModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onCreateTask={addTask}
      />
    </div>
  );
};
