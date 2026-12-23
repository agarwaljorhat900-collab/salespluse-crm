import React, { useMemo, useRef, useState } from 'react';
import {
  createColumnHelper,
  flexRender,
  getCoreRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  type SortingState,
  useReactTable,
} from '@tanstack/react-table';
import {
  ArrowUpDown,
  ChevronLeft,
  ChevronRight,
  Download,
  Edit3,
  Eye,
  Kanban,
  Plus,
  Search,
  Table2,
  Trash2,
  Upload,
} from 'lucide-react';
import { type LeadFormInput, useCrmStore } from '../../store/useCrmStore';
import type { Lead, LeadPriority, LeadSource, LeadStage } from '../../types/crm';
import { exportLeadsToCsv, parseLeadsCsv } from '../../utils/csvLeads';
import {
  LEAD_PRIORITIES,
  LEAD_SOURCES,
  LEAD_STAGES,
  TEAM_OWNERS,
} from '../../constants/crm';
import { LeadDetailsDrawer } from '../../components/crm/LeadDetailsDrawer';
import { LeadFormModal } from '../../components/crm/LeadFormModal';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';

const columnHelper = createColumnHelper<Lead>();

export const LeadsPage: React.FC = () => {
  const leads = useCrmStore((s) => s.leads);
  const addLead = useCrmStore((s) => s.addLead);
  const importLeads = useCrmStore((s) => s.importLeads);
  const updateLead = useCrmStore((s) => s.updateLead);
  const updateLeadStage = useCrmStore((s) => s.updateLeadStage);
  const deleteLead = useCrmStore((s) => s.deleteLead);

  const [viewMode, setViewMode] = useState<'table' | 'kanban'>('table');
  const [searchQuery, setSearchQuery] = useState('');
  const [stageFilter, setStageFilter] = useState<'All' | LeadStage>('All');
  const [sourceFilter, setSourceFilter] = useState<'All' | LeadSource>('All');
  const [priorityFilter, setPriorityFilter] = useState<'All' | LeadPriority>('All');
  const [ownerFilter, setOwnerFilter] = useState<string>('All');
  const [sorting, setSorting] = useState<SortingState>([]);

  const [formModalOpen, setFormModalOpen] = useState(false);
  const [editingLead, setEditingLead] = useState<Lead | null>(null);
  const [selectedLeadId, setSelectedLeadId] = useState<string | null>(null);
  const [importNotice, setImportNotice] = useState<string | null>(null);
  const [draggedLeadId, setDraggedLeadId] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const selectedLead = useMemo(
    () => leads.find((l) => l.id === selectedLeadId) || null,
    [leads, selectedLeadId]
  );

  const filteredLeads = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return leads.filter((l) => {
      if (stageFilter !== 'All' && l.stage !== stageFilter) return false;
      if (sourceFilter !== 'All' && l.source !== sourceFilter) return false;
      if (priorityFilter !== 'All' && l.priority !== priorityFilter) return false;
      if (ownerFilter !== 'All' && l.owner !== ownerFilter) return false;
      if (!q) return true;
      return (
        l.name.toLowerCase().includes(q) ||
        l.company.toLowerCase().includes(q) ||
        l.email.toLowerCase().includes(q) ||
        l.phone.toLowerCase().includes(q) ||
        l.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [leads, searchQuery, stageFilter, sourceFilter, priorityFilter, ownerFilter]);

  const handleOpenAdd = () => {
    setEditingLead(null);
    setFormModalOpen(true);
  };

  const handleOpenEdit = (lead: Lead) => {
    setEditingLead(lead);
    setFormModalOpen(true);
  };

  const handleFormSubmit = (data: LeadFormInput) => {
    if (editingLead) {
      updateLead(editingLead.id, data);
    } else {
      addLead(data);
    }
  };

  const handleImportCsv = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const text = String(reader.result || '');
      const parsed = parseLeadsCsv(text);
      if (parsed.length > 0) {
        importLeads(parsed);
        setImportNotice(`Imported ${parsed.length} lead${parsed.length > 1 ? 's' : ''} from CSV.`);
      } else {
        setImportNotice('No valid lead rows found in that CSV file.');
      }
      setTimeout(() => setImportNotice(null), 4000);
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const columns = useMemo(
    () => [
      columnHelper.accessor('name', {
        header: 'Lead & Tags',
        cell: (info) => {
          const lead = info.row.original;
          return (
            <button
              onClick={() => setSelectedLeadId(lead.id)}
              className="text-left group cursor-pointer"
            >
              <p className="font-bold text-neutral-950 group-hover:text-orange-600 transition-colors">
                {lead.name}
              </p>
              <p className="text-xs text-neutral-500">{lead.company}</p>
              {lead.tags.length > 0 && (
                <div className="mt-1 flex flex-wrap gap-1">
                  {lead.tags.slice(0, 2).map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-[#FEF8E2] px-2 py-0.5 text-[10px] font-semibold text-neutral-800"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </button>
          );
        },
      }),
      columnHelper.accessor('value', {
        header: 'Expected Revenue',
        cell: (info) => (
          <span className="font-bold text-neutral-950">
            ${info.getValue().toLocaleString()}
          </span>
        ),
      }),
      columnHelper.accessor('stage', {
        header: 'Status',
        cell: (info) => (
          <select
            value={info.getValue()}
            onChange={(e) => updateLeadStage(info.row.original.id, e.target.value as LeadStage)}
            className="rounded-full border border-neutral-200 bg-neutral-50 px-3 py-1 text-xs font-semibold text-neutral-900 outline-none focus:border-neutral-950 cursor-pointer"
          >
            {LEAD_STAGES.map((st) => (
              <option key={st} value={st}>
                {st}
              </option>
            ))}
          </select>
        ),
      }),
      columnHelper.accessor('priority', {
        header: 'Priority',
        cell: (info) => {
          const p = info.getValue();
          return (
            <Badge variant={p === 'High' ? 'orange' : p === 'Medium' ? 'yellow' : 'default'}>
              {p}
            </Badge>
          );
        },
      }),
      columnHelper.accessor('source', {
        header: 'Source',
        cell: (info) => (
          <span className="rounded-full border border-neutral-200 bg-white px-2.5 py-1 text-xs font-medium text-neutral-700">
            {info.getValue()}
          </span>
        ),
      }),
      columnHelper.accessor('owner', {
        header: 'Assigned To',
        cell: (info) => <span className="text-xs font-semibold text-neutral-800">{info.getValue()}</span>,
      }),
      columnHelper.display({
        id: 'actions',
        header: 'Actions',
        cell: (info) => {
          const lead = info.row.original;
          return (
            <div className="flex items-center gap-1">
              <button
                onClick={() => setSelectedLeadId(lead.id)}
                title="View Details"
                className="rounded-lg p-1.5 text-neutral-500 transition hover:bg-neutral-100 hover:text-neutral-950 cursor-pointer"
              >
                <Eye className="h-4 w-4" />
              </button>
              <button
                onClick={() => handleOpenEdit(lead)}
                title="Edit Lead"
                className="rounded-lg p-1.5 text-neutral-500 transition hover:bg-neutral-100 hover:text-neutral-950 cursor-pointer"
              >
                <Edit3 className="h-4 w-4" />
              </button>
              <button
                onClick={() => deleteLead(lead.id)}
                title="Delete Lead"
                className="rounded-lg p-1.5 text-neutral-400 transition hover:bg-orange-50 hover:text-orange-600 cursor-pointer"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          );
        },
      }),
    ],
    [updateLeadStage, deleteLead]
  );

  const table = useReactTable({
    data: filteredLeads,
    columns,
    state: { sorting },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    initialState: {
      pagination: { pageSize: 5 },
    },
  });

  const clearFilters = () => {
    setSearchQuery('');
    setStageFilter('All');
    setSourceFilter('All');
    setPriorityFilter('All');
    setOwnerFilter('All');
  };

  return (
    <div className="space-y-6">
      {/* Header & Top Actions */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-neutral-950 sm:text-3xl">
            Lead Management
          </h1>
          <p className="mt-1 text-sm text-neutral-500">
            {filteredLeads.length} of {leads.length} leads shown · Switch between Table and Kanban
            views.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {/* View Toggle */}
          <div className="inline-flex rounded-full border border-neutral-200 bg-white p-1">
            <button
              onClick={() => setViewMode('table')}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                viewMode === 'table'
                  ? 'bg-neutral-950 text-white'
                  : 'text-neutral-600 hover:text-neutral-950'
              }`}
            >
              <Table2 className="h-3.5 w-3.5" />
              Table
            </button>
            <button
              onClick={() => setViewMode('kanban')}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                viewMode === 'kanban'
                  ? 'bg-neutral-950 text-white'
                  : 'text-neutral-600 hover:text-neutral-950'
              }`}
            >
              <Kanban className="h-3.5 w-3.5" />
              Kanban
            </button>
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept=".csv"
            onChange={handleImportCsv}
            className="hidden"
          />
          <Button
            variant="outline"
            size="sm"
            onClick={() => fileInputRef.current?.click()}
          >
            <Upload className="h-3.5 w-3.5" />
            Import CSV
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => exportLeadsToCsv(filteredLeads)}
          >
            <Download className="h-3.5 w-3.5" />
            Export CSV
          </Button>
          <Button variant="primary" size="md" onClick={handleOpenAdd}>
            <Plus className="h-4 w-4" />
            Add Lead
          </Button>
        </div>
      </div>

      {importNotice && (
        <div className="rounded-2xl border border-[#F7D154] bg-[#FEF8E2] px-4 py-3 text-xs font-semibold text-neutral-900">
          {importNotice}
        </div>
      )}

      {/* Search & Filters Bar */}
      <Card className="p-4">
        <div className="grid gap-3 md:grid-cols-12">
          <div className="relative md:col-span-4">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
            <input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search name, company, email, tags..."
              className="w-full rounded-full border border-neutral-200 bg-neutral-50 py-2 pl-10 pr-4 text-sm outline-none transition focus:border-neutral-950 focus:bg-white"
            />
          </div>

          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 md:col-span-8">
            <select
              value={stageFilter}
              onChange={(e) => setStageFilter(e.target.value as 'All' | LeadStage)}
              className="rounded-full border border-neutral-200 bg-white px-3.5 py-2 text-xs font-semibold text-neutral-700 outline-none focus:border-neutral-950 cursor-pointer"
            >
              <option value="All">All Statuses</option>
              {LEAD_STAGES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>

            <select
              value={sourceFilter}
              onChange={(e) => setSourceFilter(e.target.value as 'All' | LeadSource)}
              className="rounded-full border border-neutral-200 bg-white px-3.5 py-2 text-xs font-semibold text-neutral-700 outline-none focus:border-neutral-950 cursor-pointer"
            >
              <option value="All">All Sources</option>
              {LEAD_SOURCES.map((src) => (
                <option key={src} value={src}>
                  {src}
                </option>
              ))}
            </select>

            <select
              value={priorityFilter}
              onChange={(e) => setPriorityFilter(e.target.value as 'All' | LeadPriority)}
              className="rounded-full border border-neutral-200 bg-white px-3.5 py-2 text-xs font-semibold text-neutral-700 outline-none focus:border-neutral-950 cursor-pointer"
            >
              <option value="All">All Priorities</option>
              {LEAD_PRIORITIES.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>

            <select
              value={ownerFilter}
              onChange={(e) => setOwnerFilter(e.target.value)}
              className="rounded-full border border-neutral-200 bg-white px-3.5 py-2 text-xs font-semibold text-neutral-700 outline-none focus:border-neutral-950 cursor-pointer"
            >
              <option value="All">All Owners</option>
              {TEAM_OWNERS.map((o) => (
                <option key={o} value={o}>
                  {o}
                </option>
              ))}
            </select>
          </div>
        </div>

        {(searchQuery ||
          stageFilter !== 'All' ||
          sourceFilter !== 'All' ||
          priorityFilter !== 'All' ||
          ownerFilter !== 'All') && (
          <div className="mt-3 flex justify-end">
            <button
              onClick={clearFilters}
              className="text-xs font-semibold text-orange-600 hover:underline cursor-pointer"
            >
              Clear all filters
            </button>
          </div>
        )}
      </Card>

      {/* Table View */}
      {viewMode === 'table' && (
        <Card className="p-0 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-neutral-100 bg-neutral-50/70 text-xs font-semibold uppercase tracking-wider text-neutral-500">
                {table.getHeaderGroups().map((hg) => (
                  <tr key={hg.id}>
                    {hg.headers.map((header) => (
                      <th
                        key={header.id}
                        onClick={header.column.getToggleSortingHandler()}
                        className="px-5 py-3.5 cursor-pointer select-none whitespace-nowrap"
                      >
                        <div className="inline-flex items-center gap-1.5">
                          {flexRender(header.column.columnDef.header, header.getContext())}
                          {header.column.getCanSort() && (
                            <ArrowUpDown className="h-3 w-3 text-neutral-400" />
                          )}
                        </div>
                      </th>
                    ))}
                  </tr>
                ))}
              </thead>
              <tbody className="divide-y divide-neutral-100">
                {table.getRowModel().rows.map((row) => (
                  <tr key={row.id} className="transition-colors hover:bg-neutral-50/60">
                    {row.getVisibleCells().map((cell) => (
                      <td key={cell.id} className="px-5 py-4 whitespace-nowrap">
                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>

            {table.getRowModel().rows.length === 0 && (
              <div className="py-14 text-center text-sm text-neutral-500">
                No leads match your current search or filters.
              </div>
            )}
          </div>

          {/* Pagination */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-neutral-100 px-5 py-3.5 text-xs text-neutral-600">
            <div className="flex items-center gap-2">
              <span>Rows per page:</span>
              <select
                value={table.getState().pagination.pageSize}
                onChange={(e) => table.setPageSize(Number(e.target.value))}
                className="rounded-lg border border-neutral-200 bg-white px-2 py-1 text-xs font-semibold outline-none cursor-pointer"
              >
                {[5, 10, 20].map((size) => (
                  <option key={size} value={size}>
                    {size}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-3">
              <span>
                Page <strong>{table.getState().pagination.pageIndex + 1}</strong> of{' '}
                <strong>{Math.max(1, table.getPageCount())}</strong>
              </span>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => table.previousPage()}
                  disabled={!table.getCanPreviousPage()}
                  className="rounded-lg border border-neutral-200 p-1.5 disabled:opacity-40 hover:bg-neutral-50 cursor-pointer disabled:cursor-not-allowed"
                  aria-label="Previous page"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  onClick={() => table.nextPage()}
                  disabled={!table.getCanNextPage()}
                  className="rounded-lg border border-neutral-200 p-1.5 disabled:opacity-40 hover:bg-neutral-50 cursor-pointer disabled:cursor-not-allowed"
                  aria-label="Next page"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </Card>
      )}

      {/* Kanban View */}
      {viewMode === 'kanban' && (
        <div className="flex gap-4 overflow-x-auto pb-4">
          {LEAD_STAGES.map((stage) => {
            const stageLeads = filteredLeads.filter((l) => l.stage === stage);
            const stageTotal = stageLeads.reduce((sum, l) => sum + l.value, 0);

            return (
              <div
                key={stage}
                onDragOver={(e) => e.preventDefault()}
                onDrop={() => {
                  if (draggedLeadId) {
                    updateLeadStage(draggedLeadId, stage);
                    setDraggedLeadId(null);
                  }
                }}
                className="flex w-72 shrink-0 flex-col rounded-3xl border border-neutral-200/80 bg-neutral-100/60 p-4"
              >
                <div className="mb-4 flex items-center justify-between">
                  <div>
                    <h2 className="text-sm font-bold text-neutral-950">{stage}</h2>
                    <p className="text-xs font-medium text-neutral-500">
                      ${stageTotal.toLocaleString()}
                    </p>
                  </div>
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-xs font-bold text-neutral-900 shadow-xs">
                    {stageLeads.length}
                  </span>
                </div>

                <div className="space-y-3">
                  {stageLeads.map((lead) => (
                    <div
                      key={lead.id}
                      draggable
                      onDragStart={() => setDraggedLeadId(lead.id)}
                      onClick={() => setSelectedLeadId(lead.id)}
                      className="cursor-pointer rounded-2xl border border-neutral-200/70 bg-white p-4 shadow-xs transition hover:-translate-y-0.5 hover:shadow-md"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="text-sm font-bold text-neutral-950">{lead.name}</p>
                          <p className="text-xs text-neutral-500">{lead.company}</p>
                        </div>
                        <Badge
                          variant={
                            lead.priority === 'High'
                              ? 'orange'
                              : lead.priority === 'Medium'
                              ? 'yellow'
                              : 'default'
                          }
                          className="px-2 py-0.5 text-[10px]"
                        >
                          {lead.priority}
                        </Badge>
                      </div>

                      <div className="mt-3 flex items-center justify-between text-xs">
                        <span className="font-extrabold text-neutral-950">
                          ${lead.value.toLocaleString()}
                        </span>
                        <span className="text-neutral-500">{lead.source}</span>
                      </div>

                      {lead.tags.length > 0 && (
                        <div className="mt-2.5 flex flex-wrap gap-1">
                          {lead.tags.slice(0, 2).map((t) => (
                            <span
                              key={t}
                              className="rounded-full bg-[#FEF8E2] px-2 py-0.5 text-[10px] font-semibold text-neutral-800"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}

                  {stageLeads.length === 0 && (
                    <div className="rounded-2xl border border-dashed border-neutral-200 py-8 text-center text-xs text-neutral-400">
                      Drop lead here
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Add / Edit Lead Modal */}
      <LeadFormModal
        isOpen={formModalOpen}
        onClose={() => setFormModalOpen(false)}
        onSubmitLead={handleFormSubmit}
        initialLead={editingLead}
      />

      {/* Lead Details Slide-Over Drawer */}
      <LeadDetailsDrawer
        lead={selectedLead}
        onClose={() => setSelectedLeadId(null)}
        onEdit={(lead) => {
          setSelectedLeadId(null);
          handleOpenEdit(lead);
        }}
      />
    </div>
  );
};
