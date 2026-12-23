import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  ArrowUpRight,
  Briefcase,
  CalendarClock,
  CheckCircle2,
  DollarSign,
  Mail,
  MessageCircle,
  PhoneCall,
  TrendingUp,
  UserPlus,
  Users,
} from 'lucide-react';
import mockData from '../../data/mockDashboardData.json';
import { useAuthStore } from '../../store/useAuthStore';
import { useCrmStore } from '../../store/useCrmStore';
import { useCustomerStore } from '../../store/useCustomerStore';
import { useDealStore } from '../../store/useDealStore';
import { Badge } from '../../components/ui/Badge';
import { Card } from '../../components/ui/Card';

const DEAL_STAGES = ['New', 'Qualified', 'Proposal', 'Negotiation', 'Won', 'Lost'] as const;

export const OverviewPage: React.FC = () => {
  const user = useAuthStore((s) => s.user);
  const leads = useCrmStore((s) => s.leads);
  const tasks = useCrmStore((s) => s.tasks);
  const deals = useDealStore((s) => s.deals);
  const customers = useCustomerStore((s) => s.customers);

  const liveMetrics = useMemo(() => {
    const wonDeals = deals.filter((d) => d.stage === 'Won');
    const lostDeals = deals.filter((d) => d.stage === 'Lost');
    const revenue = wonDeals.reduce((sum, d) => sum + d.value, 0);
    const closedCount = wonDeals.length + lostDeals.length;
    const conversionRate =
      closedCount > 0 ? Number(((wonDeals.length / closedCount) * 100).toFixed(1)) : 0;

    const callTasks = tasks.filter((t) => t.type === 'Call');
    const completedCalls = callTasks.filter((t) => t.status === 'Completed').length;
    const pendingTasks = tasks.filter((t) => t.status !== 'Completed');
    const overdueCount = tasks.filter((t) => t.status === 'Overdue').length;

    return {
      totalLeads: leads.length,
      totalCustomers: customers.length,
      todaysCalls: callTasks.length,
      completedCalls,
      followUpsDue: pendingTasks.length,
      overdueCount,
      revenue,
      wonCount: wonDeals.length,
      lostCount: lostDeals.length,
      conversionRate,
      pendingTasks,
    };
  }, [leads, tasks, deals, customers]);

  const activityIcon = (type: string) => {
    switch (type) {
      case 'whatsapp':
        return <MessageCircle className="h-4 w-4 text-emerald-600" />;
      case 'call':
        return <PhoneCall className="h-4 w-4 text-neutral-900 dark:text-neutral-200" />;
      case 'deal':
        return <Briefcase className="h-4 w-4 text-orange-600" />;
      case 'email':
        return <Mail className="h-4 w-4 text-neutral-700 dark:text-neutral-300" />;
      default:
        return <UserPlus className="h-4 w-4 text-orange-500" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-neutral-950 dark:text-white sm:text-3xl">
            Sales Dashboard
          </h1>
          <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">
            Welcome back, {user?.name || 'Team'} · {user?.company || 'SalesPulse CRM'} (
            {liveMetrics.totalCustomers} active customers)
          </p>
        </div>
        <div className="flex items-center gap-2.5">
          <Link
            to="/app/leads"
            className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 bg-white px-4 py-2 text-xs font-semibold text-neutral-900 transition hover:bg-neutral-50 dark:border-neutral-700 dark:bg-neutral-800 dark:text-white"
          >
            View Leads
          </Link>
          <Link
            to="/app/deals"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#0A0A0A] px-4 py-2 text-xs font-semibold text-white transition hover:bg-neutral-800 dark:bg-[#F7D154] dark:text-neutral-950"
          >
            Open Pipeline
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      {/* Live KPI Widgets synced from Leads, Deals, Tasks */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <Card className="p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
              Total Leads
            </span>
            <div className="rounded-xl bg-[#FEF8E2] p-2 text-neutral-950">
              <Users className="h-4 w-4" />
            </div>
          </div>
          <p className="mt-3 text-2xl font-extrabold text-neutral-950 dark:text-white">
            {liveMetrics.totalLeads}
          </p>
          <p className="mt-1 text-xs font-semibold text-emerald-600">
            Live workspace count
          </p>
        </Card>

        <Card className="p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
              Call Tasks
            </span>
            <div className="rounded-xl bg-neutral-100 p-2 text-neutral-900 dark:bg-neutral-800 dark:text-white">
              <PhoneCall className="h-4 w-4" />
            </div>
          </div>
          <p className="mt-3 text-2xl font-extrabold text-neutral-950 dark:text-white">
            {liveMetrics.todaysCalls}
          </p>
          <p className="mt-1 text-xs text-neutral-500">
            {liveMetrics.completedCalls} completed ·{' '}
            {liveMetrics.todaysCalls - liveMetrics.completedCalls} open
          </p>
        </Card>

        <Card className="p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
              Follow Ups
            </span>
            <div className="rounded-xl bg-orange-50 p-2 text-orange-600">
              <CalendarClock className="h-4 w-4" />
            </div>
          </div>
          <p className="mt-3 text-2xl font-extrabold text-neutral-950 dark:text-white">
            {liveMetrics.followUpsDue}
          </p>
          <p className="mt-1 text-xs font-semibold text-orange-600">
            {liveMetrics.overdueCount} overdue
          </p>
        </Card>

        <Card className="p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
              Won Revenue
            </span>
            <div className="rounded-xl bg-[#FEF8E2] p-2 text-orange-600">
              <DollarSign className="h-4 w-4" />
            </div>
          </div>
          <p className="mt-3 text-2xl font-extrabold text-neutral-950 dark:text-white">
            ${liveMetrics.revenue.toLocaleString()}
          </p>
          <p className="mt-1 text-xs font-semibold text-emerald-600">
            {liveMetrics.wonCount} won · {liveMetrics.lostCount} lost
          </p>
        </Card>

        <Card className="p-5 sm:col-span-2 lg:col-span-1">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
              Conversion Rate
            </span>
            <div className="rounded-xl bg-emerald-50 p-2 text-emerald-600">
              <TrendingUp className="h-4 w-4" />
            </div>
          </div>
          <p className="mt-3 text-2xl font-extrabold text-neutral-950 dark:text-white">
            {liveMetrics.conversionRate}%
          </p>
          <p className="mt-1 text-xs font-semibold text-emerald-600">
            Won vs closed deals
          </p>
        </Card>
      </div>

      {/* Charts Row: Monthly Leads + Sales Funnel + Performance */}
      <div className="grid gap-6 lg:grid-cols-12">
        <Card className="lg:col-span-5">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-neutral-950 dark:text-white">
                Monthly Leads
              </h2>
              <p className="text-xs text-neutral-500">Total captured vs. qualified leads</p>
            </div>
            <Badge variant="yellow">6 Months</Badge>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={mockData.monthlyLeads}
                margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
              >
                <defs>
                  <linearGradient id="leadsGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#F7D154" stopOpacity={0.55} />
                    <stop offset="95%" stopColor="#F7D154" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
                <XAxis
                  dataKey="month"
                  tick={{ fontSize: 12, fill: '#737373' }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis tick={{ fontSize: 12, fill: '#737373' }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    borderRadius: '14px',
                    border: '1px solid #e5e5e5',
                    fontSize: '12px',
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="leads"
                  stroke="#0A0A0A"
                  strokeWidth={2}
                  fill="url(#leadsGrad)"
                  name="Total Leads"
                />
                <Area
                  type="monotone"
                  dataKey="qualified"
                  stroke="#F97316"
                  strokeWidth={2}
                  fillOpacity={0}
                  name="Qualified"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="lg:col-span-4">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-neutral-950 dark:text-white">
                Sales Funnel
              </h2>
              <p className="text-xs text-neutral-500">Lead count across deal stages</p>
            </div>
            <Badge variant="orange">Conversion</Badge>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={mockData.salesFunnel}
                layout="vertical"
                margin={{ top: 5, right: 16, left: 10, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" horizontal={false} />
                <XAxis
                  type="number"
                  tick={{ fontSize: 11, fill: '#737373' }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  dataKey="stage"
                  type="category"
                  width={80}
                  tick={{ fontSize: 11, fill: '#737373' }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  contentStyle={{
                    borderRadius: '14px',
                    border: '1px solid #e5e5e5',
                    fontSize: '12px',
                  }}
                />
                <Bar dataKey="count" fill="#F97316" radius={[0, 8, 8, 0]} name="Deals" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="lg:col-span-3">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-neutral-950 dark:text-white">Performance</h2>
              <p className="text-xs text-neutral-500">Weekly target vs. achieved</p>
            </div>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={mockData.performance}
                margin={{ top: 10, right: 6, left: -18, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
                <XAxis
                  dataKey="week"
                  tick={{ fontSize: 11, fill: '#737373' }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis tick={{ fontSize: 11, fill: '#737373' }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    borderRadius: '14px',
                    border: '1px solid #e5e5e5',
                    fontSize: '12px',
                  }}
                />
                <Bar dataKey="target" fill="#E5E5E5" radius={[6, 6, 0, 0]} name="Target ($)" />
                <Bar dataKey="achieved" fill="#F7D154" radius={[6, 6, 0, 0]} name="Achieved ($)" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* Bottom Widgets: Recent Activities, Upcoming Tasks, Live Sales Pipeline */}
      <div className="grid gap-6 lg:grid-cols-12">
        <Card className="lg:col-span-4">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-base font-bold text-neutral-950 dark:text-white">
              Recent Activities
            </h2>
            <span className="text-xs font-medium text-neutral-400">Live feed</span>
          </div>
          <div className="space-y-3">
            {mockData.recentActivities.map((act) => (
              <div
                key={act.id}
                className="flex items-start gap-3 rounded-2xl border border-neutral-100 bg-neutral-50/60 p-3 dark:border-neutral-800 dark:bg-neutral-800/50"
              >
                <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-white shadow-xs dark:bg-neutral-900">
                  {activityIcon(act.type)}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-bold text-neutral-950 dark:text-white">
                    {act.title}
                  </p>
                  <p className="truncate text-[11px] text-neutral-500">
                    {act.actor} · {act.target}
                  </p>
                </div>
                <span className="shrink-0 text-[10px] font-medium text-neutral-400">
                  {act.time}
                </span>
              </div>
            ))}
          </div>
        </Card>

        <Card className="lg:col-span-4">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-base font-bold text-neutral-950 dark:text-white">
              Upcoming Follow-ups
            </h2>
            <Link to="/app/tasks" className="text-xs font-semibold text-orange-600 hover:underline">
              Manage tasks
            </Link>
          </div>
          <div className="space-y-3">
            {liveMetrics.pendingTasks.slice(0, 4).map((task) => (
              <div
                key={task.id}
                className="flex items-center justify-between gap-3 rounded-2xl border border-neutral-100 bg-neutral-50/60 p-3.5 dark:border-neutral-800 dark:bg-neutral-800/50"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-neutral-300" />
                  <div className="min-w-0">
                    <p className="truncate text-xs font-bold text-neutral-950 dark:text-white">
                      {task.title}
                    </p>
                    <p className="truncate text-[11px] text-neutral-500">
                      {task.leadName} · {task.dueDate}, {task.dueTime}
                    </p>
                  </div>
                </div>
                <Badge variant={task.priority === 'High' ? 'orange' : 'yellow'}>
                  {task.priority}
                </Badge>
              </div>
            ))}
            {liveMetrics.pendingTasks.length === 0 && (
              <p className="py-8 text-center text-xs text-neutral-500">
                All upcoming tasks are completed!
              </p>
            )}
          </div>
        </Card>

        <Card className="lg:col-span-4">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-base font-bold text-neutral-950 dark:text-white">
              Sales Pipeline (Live Deals)
            </h2>
            <Link to="/app/deals" className="text-xs font-semibold text-orange-600 hover:underline">
              View board
            </Link>
          </div>
          <div className="space-y-3">
            {DEAL_STAGES.map((stage) => {
              const stageDeals = deals.filter((d) => d.stage === stage);
              const stageValue = stageDeals.reduce((sum, d) => sum + d.value, 0);
              const totalValue = deals.reduce((sum, d) => sum + d.value, 0) || 1;
              const pct = Math.round((stageValue / totalValue) * 100);

              return (
                <div key={stage} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-neutral-800 dark:text-neutral-200">
                      {stage}{' '}
                      <span className="text-neutral-400">({stageDeals.length})</span>
                    </span>
                    <span className="font-bold text-neutral-950 dark:text-white">
                      ${stageValue.toLocaleString()}
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-neutral-100 dark:bg-neutral-800">
                    <div
                      className={`h-full rounded-full ${
                        stage === 'Won'
                          ? 'bg-emerald-500'
                          : stage === 'Proposal' || stage === 'Negotiation'
                          ? 'bg-orange-500'
                          : stage === 'Lost'
                          ? 'bg-neutral-300'
                          : 'bg-[#F7D154]'
                      }`}
                      style={{ width: `${Math.max(pct, 6)}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      </div>
    </div>
  );
};
