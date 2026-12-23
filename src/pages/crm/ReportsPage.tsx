import React, { useState } from 'react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  Award,
  DollarSign,
  Download,
  FileSpreadsheet,
  FileText,
  TrendingUp,
  Users,
} from 'lucide-react';
import analyticsData from '../../data/mockAnalyticsData.json';
import {
  exportAnalyticsToCsv,
  exportAnalyticsToExcel,
  exportAnalyticsToPdf,
} from '../../utils/exportReports';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';

const PIE_COLORS = ['#0A0A0A', '#F7D154', '#F97316', '#FB923C', '#525252', '#D4D4D4'];

export const ReportsPage: React.FC = () => {
  const [range, setRange] = useState<'6M' | '3M'>('6M');

  const monthlySlice =
    range === '3M'
      ? analyticsData.monthlyReports.slice(-3)
      : analyticsData.monthlyReports;

  const heatColor = (val: number) => {
    if (val >= 20) return 'bg-orange-500 text-white';
    if (val >= 14) return 'bg-[#F7D154] text-neutral-950';
    if (val >= 8) return 'bg-[#FEF8E2] text-neutral-900';
    return 'bg-neutral-100 text-neutral-500';
  };

  return (
    <div className="space-y-6">
      {/* Header & Export Actions */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-neutral-950 sm:text-3xl">
            Analytics &amp; Reports
          </h1>
          <p className="mt-1 text-sm text-neutral-500">
            Revenue, lead sources, conversion rates, team performance, and monthly breakdowns.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="inline-flex rounded-full border border-neutral-200 bg-white p-1">
            {(['3M', '6M'] as const).map((r) => (
              <button
                key={r}
                onClick={() => setRange(r)}
                className={`rounded-full px-3 py-1 text-xs font-semibold transition cursor-pointer ${
                  range === r
                    ? 'bg-neutral-950 text-white'
                    : 'text-neutral-600 hover:text-neutral-950'
                }`}
              >
                {r}
              </button>
            ))}
          </div>

          <Button variant="outline" size="sm" onClick={exportAnalyticsToCsv}>
            <Download className="h-3.5 w-3.5" />
            Export CSV
          </Button>
          <Button variant="outline" size="sm" onClick={exportAnalyticsToPdf}>
            <FileText className="h-3.5 w-3.5 text-orange-600" />
            Export PDF
          </Button>
          <Button variant="primary" size="sm" onClick={exportAnalyticsToExcel}>
            <FileSpreadsheet className="h-3.5 w-3.5 text-[#F7D154]" />
            Export Excel
          </Button>
        </div>
      </div>

      {/* KPI Strip */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
              Revenue
            </span>
            <div className="rounded-xl bg-[#FEF8E2] p-2 text-orange-600">
              <DollarSign className="h-4 w-4" />
            </div>
          </div>
          <p className="mt-2.5 text-2xl font-extrabold text-neutral-950">
            ${analyticsData.summary.totalRevenue.toLocaleString()}
          </p>
          <p className="mt-1 text-xs font-semibold text-emerald-600">
            {analyticsData.summary.revenueGrowth} vs prior period
          </p>
        </Card>

        <Card className="p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
              Conversion Rate
            </span>
            <div className="rounded-xl bg-emerald-50 p-2 text-emerald-600">
              <TrendingUp className="h-4 w-4" />
            </div>
          </div>
          <p className="mt-2.5 text-2xl font-extrabold text-neutral-950">
            {analyticsData.summary.conversionRate}%
          </p>
          <p className="mt-1 text-xs font-semibold text-emerald-600">
            {analyticsData.summary.conversionDelta} improvement
          </p>
        </Card>

        <Card className="p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
              Deals Closed
            </span>
            <div className="rounded-xl bg-neutral-100 p-2 text-neutral-900">
              <Award className="h-4 w-4" />
            </div>
          </div>
          <p className="mt-2.5 text-2xl font-extrabold text-neutral-950">
            {analyticsData.summary.dealsClosed}
          </p>
          <p className="mt-1 text-xs text-neutral-500">
            Avg cycle: {analyticsData.summary.avgDealCycleDays} days
          </p>
        </Card>

        <Card className="p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
              Active Reps
            </span>
            <div className="rounded-xl bg-orange-50 p-2 text-orange-600">
              <Users className="h-4 w-4" />
            </div>
          </div>
          <p className="mt-2.5 text-2xl font-extrabold text-neutral-950">
            {analyticsData.userPerformance.length}
          </p>
          <p className="mt-1 text-xs text-neutral-500">All reps above 28% win rate</p>
        </Card>
      </div>

      {/* Row 1: Area Chart (Revenue) + Pie Chart (Lead Sources) */}
      <div className="grid gap-6 lg:grid-cols-12">
        <Card className="lg:col-span-7">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-neutral-950">Revenue vs Forecast (Area)</h2>
              <p className="text-xs text-neutral-500">Monthly closed revenue against forecast</p>
            </div>
            <Badge variant="yellow">Revenue</Badge>
          </div>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlySlice} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                <defs>
                  <linearGradient id="revArea" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#F7D154" stopOpacity={0.65} />
                    <stop offset="95%" stopColor="#F7D154" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#737373' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#737373' }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    borderRadius: '14px',
                    border: '1px solid #e5e5e5',
                    fontSize: '12px',
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke="#0A0A0A"
                  strokeWidth={2.5}
                  fill="url(#revArea)"
                  name="Revenue ($)"
                />
                <Area
                  type="monotone"
                  dataKey="forecast"
                  stroke="#F97316"
                  strokeWidth={2}
                  strokeDasharray="4 4"
                  fillOpacity={0}
                  name="Forecast ($)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="lg:col-span-5">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-neutral-950">Lead Sources (Pie)</h2>
              <p className="text-xs text-neutral-500">Share of leads by acquisition channel</p>
            </div>
            <Badge variant="orange">Channels</Badge>
          </div>
          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={analyticsData.leadSources}
                  dataKey="count"
                  nameKey="source"
                  cx="50%"
                  cy="50%"
                  innerRadius={48}
                  outerRadius={84}
                  paddingAngle={3}
                >
                  {analyticsData.leadSources.map((entry, idx) => (
                    <Cell key={entry.source} fill={PIE_COLORS[idx % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    borderRadius: '14px',
                    border: '1px solid #e5e5e5',
                    fontSize: '12px',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-2 grid grid-cols-3 gap-2 text-[11px]">
            {analyticsData.leadSources.map((src, idx) => (
              <div key={src.source} className="flex items-center gap-1.5">
                <span
                  className="h-2.5 w-2.5 shrink-0 rounded-full"
                  style={{ backgroundColor: PIE_COLORS[idx % PIE_COLORS.length] }}
                />
                <span className="truncate font-medium text-neutral-700">
                  {src.source} ({src.count})
                </span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Row 2: Line Chart (Conversion Rate) + Bar Chart (Sales & User Performance) */}
      <div className="grid gap-6 lg:grid-cols-12">
        <Card className="lg:col-span-6">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-neutral-950">Conversion Rate Trend (Line)</h2>
              <p className="text-xs text-neutral-500">Lead-to-Won conversion percentage</p>
            </div>
            <Badge variant="green">+3.8%</Badge>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={monthlySlice} margin={{ top: 10, right: 10, left: -15, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#737373' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#737373' }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    borderRadius: '14px',
                    border: '1px solid #e5e5e5',
                    fontSize: '12px',
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="conversionRate"
                  stroke="#F97316"
                  strokeWidth={3}
                  dot={{ r: 4, fill: '#0A0A0A' }}
                  name="Conversion %"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="lg:col-span-6">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-neutral-950">
                Sales &amp; User Performance (Bar)
              </h2>
              <p className="text-xs text-neutral-500">Revenue closed by sales representative</p>
            </div>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={analyticsData.userPerformance}
                margin={{ top: 10, right: 10, left: -10, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
                <XAxis dataKey="user" tick={{ fontSize: 11, fill: '#737373' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#737373' }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    borderRadius: '14px',
                    border: '1px solid #e5e5e5',
                    fontSize: '12px',
                  }}
                />
                <Bar dataKey="revenue" fill="#0A0A0A" radius={[8, 8, 0, 0]} name="Revenue ($)" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* Row 3: Follow-up Activity Heatmap + User Performance Table */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Heatmap */}
        <Card className="lg:col-span-6">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-neutral-950">
                Follow-up Activity Heatmap
              </h2>
              <p className="text-xs text-neutral-500">
                Calls, WhatsApp &amp; task completions by day and time slot
              </p>
            </div>
            <Badge variant="yellow">Peak: Thu 3 PM</Badge>
          </div>

          <div className="overflow-x-auto">
            <div className="min-w-[360px] space-y-2">
              <div className="grid grid-cols-7 gap-2 text-center text-[11px] font-semibold text-neutral-400">
                <div />
                {analyticsData.heatmapSlots.map((slot) => (
                  <div key={slot}>{slot}</div>
                ))}
              </div>
              {analyticsData.activityHeatmap.map((row) => (
                <div key={row.day} className="grid grid-cols-7 items-center gap-2">
                  <span className="text-xs font-bold text-neutral-700">{row.day}</span>
                  {row.slots.map((val, idx) => (
                    <div
                      key={idx}
                      title={`${row.day} ${analyticsData.heatmapSlots[idx]}: ${val} activities`}
                      className={`flex h-9 items-center justify-center rounded-xl text-xs font-bold transition hover:scale-105 ${heatColor(
                        val
                      )}`}
                    >
                      {val}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </Card>

        {/* User Performance & Monthly Reports Summary */}
        <Card className="lg:col-span-6 p-0 overflow-hidden">
          <div className="border-b border-neutral-100 px-6 py-4">
            <h2 className="text-base font-bold text-neutral-950">User Performance Breakdown</h2>
            <p className="text-xs text-neutral-500">Calls, follow-ups, deals won &amp; win rate</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-neutral-100 bg-neutral-50/70 font-semibold uppercase tracking-wider text-neutral-500">
                <tr>
                  <th className="px-5 py-3">Rep</th>
                  <th className="px-4 py-3">Calls</th>
                  <th className="px-4 py-3">Follow-ups</th>
                  <th className="px-4 py-3">Won</th>
                  <th className="px-4 py-3">Win Rate</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100">
                {analyticsData.userPerformance.map((rep) => (
                  <tr key={rep.user} className="hover:bg-neutral-50/60">
                    <td className="px-5 py-3.5">
                      <p className="font-bold text-neutral-950">{rep.user}</p>
                      <p className="text-[11px] text-neutral-500">{rep.role}</p>
                    </td>
                    <td className="px-4 py-3.5 font-medium text-neutral-800">{rep.calls}</td>
                    <td className="px-4 py-3.5 font-medium text-neutral-800">{rep.followUps}</td>
                    <td className="px-4 py-3.5 font-bold text-neutral-950">{rep.dealsWon}</td>
                    <td className="px-4 py-3.5">
                      <Badge variant="green">{rep.winRate}%</Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>

      {/* Monthly Reports Table */}
      <Card className="p-0 overflow-hidden">
        <div className="border-b border-neutral-100 px-6 py-4">
          <h2 className="text-base font-bold text-neutral-950">Monthly Reports</h2>
          <p className="text-xs text-neutral-500">
            Month-by-month revenue, forecast, leads captured, and conversion rate
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-neutral-100 bg-neutral-50/70 text-xs font-semibold uppercase tracking-wider text-neutral-500">
              <tr>
                <th className="px-6 py-3.5">Month</th>
                <th className="px-6 py-3.5">Revenue</th>
                <th className="px-6 py-3.5">Forecast</th>
                <th className="px-6 py-3.5">Leads</th>
                <th className="px-6 py-3.5">Deals Won</th>
                <th className="px-6 py-3.5">Conversion Rate</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100">
              {monthlySlice.map((m) => (
                <tr key={m.month} className="hover:bg-neutral-50/60">
                  <td className="px-6 py-3.5 font-bold text-neutral-950">{m.month} 2026</td>
                  <td className="px-6 py-3.5 font-bold text-neutral-950">
                    ${m.revenue.toLocaleString()}
                  </td>
                  <td className="px-6 py-3.5 text-neutral-600">${m.forecast.toLocaleString()}</td>
                  <td className="px-6 py-3.5 text-neutral-700">{m.leads}</td>
                  <td className="px-6 py-3.5 font-semibold text-neutral-900">{m.dealsWon}</td>
                  <td className="px-6 py-3.5">
                    <Badge variant="yellow">{m.conversionRate}%</Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};
