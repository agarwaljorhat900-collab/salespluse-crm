import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Calendar,
  DollarSign,
  GripVertical,
  MessageSquare,
  Plus,
  Trash2,
  TrendingUp,
  Trophy,
  User,
} from 'lucide-react';
import { useDealStore } from '../../store/useDealStore';
import type { Deal, DealStage } from '../../types/deal';
import { DealFormModal } from '../../components/crm/DealFormModal';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Modal } from '../../components/ui/Modal';

const PIPELINE_COLUMNS: { stage: DealStage; accent: string }[] = [
  { stage: 'New', accent: 'bg-neutral-900' },
  { stage: 'Qualified', accent: 'bg-[#F7D154]' },
  { stage: 'Proposal', accent: 'bg-orange-400' },
  { stage: 'Negotiation', accent: 'bg-orange-600' },
  { stage: 'Won', accent: 'bg-emerald-500' },
  { stage: 'Lost', accent: 'bg-neutral-400' },
];

export const PipelinePage: React.FC = () => {
  const deals = useDealStore((s) => s.deals);
  const addDeal = useDealStore((s) => s.addDeal);
  const moveDeal = useDealStore((s) => s.moveDeal);
  const updateDealNotes = useDealStore((s) => s.updateDealNotes);
  const deleteDeal = useDealStore((s) => s.deleteDeal);

  const [draggedDealId, setDraggedDealId] = useState<string | null>(null);
  const [dragOverStage, setDragOverStage] = useState<DealStage | null>(null);
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [notesDeal, setNotesDeal] = useState<Deal | null>(null);
  const [notesDraft, setNotesDraft] = useState('');

  const stats = useMemo(() => {
    const activeDeals = deals.filter((d) => d.stage !== 'Lost');
    const totalPipeline = activeDeals.reduce((sum, d) => sum + d.value, 0);
    const revenueForecast = Math.round(
      activeDeals.reduce((sum, d) => sum + (d.value * d.probability) / 100, 0)
    );
    const wonCount = deals.filter((d) => d.stage === 'Won').length;
    const lostCount = deals.filter((d) => d.stage === 'Lost').length;
    const closedCount = wonCount + lostCount;
    const winRate = closedCount > 0 ? Math.round((wonCount / closedCount) * 100) : 0;

    return {
      totalPipeline,
      revenueForecast,
      winRate,
      wonCount,
      activeCount: activeDeals.length,
    };
  }, [deals]);

  const handleOpenNotes = (deal: Deal) => {
    setNotesDeal(deal);
    setNotesDraft(deal.notes);
  };

  const handleSaveNotes = (e: React.FormEvent) => {
    e.preventDefault();
    if (!notesDeal) return;
    updateDealNotes(notesDeal.id, notesDraft);
    setNotesDeal(null);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-neutral-950 sm:text-3xl">
            Sales Pipeline
          </h1>
          <p className="mt-1 text-sm text-neutral-500">
            Drag and drop deal cards across stages to update probability and revenue forecast.
          </p>
        </div>

        <Button variant="primary" size="md" onClick={() => setAddModalOpen(true)}>
          <Plus className="h-4 w-4" />
          Add Deal
        </Button>
      </div>

      {/* Pipeline Statistics */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
              Total Pipeline
            </span>
            <div className="rounded-xl bg-neutral-100 p-2 text-neutral-900">
              <DollarSign className="h-4 w-4" />
            </div>
          </div>
          <p className="mt-2.5 text-2xl font-extrabold text-neutral-950">
            ${stats.totalPipeline.toLocaleString()}
          </p>
          <p className="mt-1 text-xs text-neutral-500">{stats.activeCount} active deals</p>
        </Card>

        <Card className="p-5 border-[#F7D154]/60 bg-[#FEF8E2]/40">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
              Revenue Forecast
            </span>
            <div className="rounded-xl bg-[#F7D154] p-2 text-neutral-950">
              <TrendingUp className="h-4 w-4" />
            </div>
          </div>
          <p className="mt-2.5 text-2xl font-extrabold text-neutral-950">
            ${stats.revenueForecast.toLocaleString()}
          </p>
          <p className="mt-1 text-xs font-medium text-neutral-600">
            Weighted by deal probability
          </p>
        </Card>

        <Card className="p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
              Win Rate
            </span>
            <div className="rounded-xl bg-emerald-50 p-2 text-emerald-600">
              <Trophy className="h-4 w-4" />
            </div>
          </div>
          <p className="mt-2.5 text-2xl font-extrabold text-neutral-950">{stats.winRate}%</p>
          <p className="mt-1 text-xs text-emerald-600 font-semibold">
            {stats.wonCount} closed won
          </p>
        </Card>

        <Card className="p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
              Avg Deal Size
            </span>
            <Badge variant="orange">Live</Badge>
          </div>
          <p className="mt-2.5 text-2xl font-extrabold text-neutral-950">
            $
            {stats.activeCount > 0
              ? Math.round(stats.totalPipeline / stats.activeCount).toLocaleString()
              : 0}
          </p>
          <p className="mt-1 text-xs text-neutral-500">Across open stages</p>
        </Card>
      </div>

      {/* 6-Column Drag & Drop Kanban Board */}
      <div className="flex gap-4 overflow-x-auto pb-4">
        {PIPELINE_COLUMNS.map(({ stage, accent }) => {
          const columnDeals = deals.filter((d) => d.stage === stage);
          const columnTotal = columnDeals.reduce((sum, d) => sum + d.value, 0);
          const isDragOver = dragOverStage === stage;

          return (
            <div
              key={stage}
              onDragOver={(e) => {
                e.preventDefault();
                if (dragOverStage !== stage) setDragOverStage(stage);
              }}
              onDragLeave={() => {
                if (dragOverStage === stage) setDragOverStage(null);
              }}
              onDrop={() => {
                if (draggedDealId) {
                  moveDeal(draggedDealId, stage);
                }
                setDraggedDealId(null);
                setDragOverStage(null);
              }}
              className={`flex w-80 shrink-0 flex-col rounded-3xl border p-4 transition-colors duration-200 ${
                isDragOver
                  ? 'border-orange-400 bg-[#FEF8E2]/60'
                  : 'border-neutral-200/80 bg-neutral-100/60'
              }`}
            >
              {/* Column Header */}
              <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className={`h-2.5 w-2.5 rounded-full ${accent}`} />
                  <div>
                    <h2 className="text-sm font-bold text-neutral-950">{stage}</h2>
                    <p className="text-xs font-medium text-neutral-500">
                      ${columnTotal.toLocaleString()}
                    </p>
                  </div>
                </div>
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-xs font-bold text-neutral-900 shadow-xs">
                  {columnDeals.length}
                </span>
              </div>

              {/* Cards */}
              <div className="space-y-3">
                {columnDeals.map((deal) => (
                  <motion.div
                    key={deal.id}
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2 }}
                    draggable
                    onDragStart={() => setDraggedDealId(deal.id)}
                    onDragEnd={() => {
                      setDraggedDealId(null);
                      setDragOverStage(null);
                    }}
                    className={`group rounded-2xl border border-neutral-200/80 bg-white p-4 shadow-xs transition hover:-translate-y-0.5 hover:shadow-md cursor-grab active:cursor-grabbing ${
                      draggedDealId === deal.id ? 'opacity-50 ring-2 ring-orange-400' : ''
                    }`}
                  >
                    {/* Card Top */}
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="truncate text-sm font-bold text-neutral-950">
                          {deal.customer}
                        </p>
                        <p className="truncate text-xs text-neutral-500">{deal.company}</p>
                      </div>
                      <div className="flex items-center gap-1 shrink-0">
                        <GripVertical className="h-4 w-4 text-neutral-300 group-hover:text-neutral-500" />
                        <button
                          onClick={() => deleteDeal(deal.id)}
                          aria-label="Delete deal"
                          className="rounded-lg p-1 text-neutral-300 hover:bg-orange-50 hover:text-orange-600 cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>

                    {/* Value & Probability */}
                    <div className="mt-3 flex items-center justify-between">
                      <span className="text-base font-extrabold text-neutral-950">
                        ${deal.value.toLocaleString()}
                      </span>
                      <Badge
                        variant={
                          deal.probability >= 75
                            ? 'green'
                            : deal.probability >= 40
                            ? 'yellow'
                            : 'default'
                        }
                        className="px-2.5 py-0.5 text-[11px]"
                      >
                        {deal.probability}% prob
                      </Badge>
                    </div>

                    {/* Probability Progress Bar */}
                    <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-neutral-100">
                      <div
                        className={`h-full rounded-full transition-all duration-300 ${accent}`}
                        style={{ width: `${deal.probability}%` }}
                      />
                    </div>

                    {/* Close Date & Owner */}
                    <div className="mt-3 flex items-center justify-between text-[11px] text-neutral-500">
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="h-3 w-3 text-neutral-400" />
                        {deal.expectedCloseDate}
                      </span>
                      <span className="inline-flex items-center gap-1 font-medium text-neutral-700">
                        <User className="h-3 w-3 text-neutral-400" />
                        {deal.owner.split(' ')[0]}
                      </span>
                    </div>

                    {/* Notes Preview */}
                    <button
                      onClick={() => handleOpenNotes(deal)}
                      className="mt-3 flex w-full items-start gap-1.5 rounded-xl bg-neutral-50 p-2.5 text-left text-[11px] text-neutral-600 transition hover:bg-[#FEF8E2]/60 cursor-pointer"
                    >
                      <MessageSquare className="mt-0.5 h-3 w-3 shrink-0 text-orange-500" />
                      <span className="line-clamp-2">
                        {deal.notes || 'Add deal notes...'}
                      </span>
                    </button>

                    {/* Quick Stage Switcher (Touch/Mobile Friendly) */}
                    <div className="mt-3 border-t border-neutral-100 pt-2.5">
                      <select
                        value={deal.stage}
                        onChange={(e) => moveDeal(deal.id, e.target.value as DealStage)}
                        aria-label="Move deal stage"
                        className="w-full rounded-xl border border-neutral-200 bg-neutral-50 px-2.5 py-1.5 text-[11px] font-semibold text-neutral-700 outline-none focus:border-neutral-950 cursor-pointer"
                      >
                        {PIPELINE_COLUMNS.map((col) => (
                          <option key={col.stage} value={col.stage}>
                            Stage: {col.stage}
                          </option>
                        ))}
                      </select>
                    </div>
                  </motion.div>
                ))}

                {columnDeals.length === 0 && (
                  <div className="rounded-2xl border border-dashed border-neutral-300/80 py-10 text-center text-xs text-neutral-400">
                    Drag a deal here
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Add Deal Modal */}
      <DealFormModal
        isOpen={addModalOpen}
        onClose={() => setAddModalOpen(false)}
        onSubmitDeal={addDeal}
      />

      {/* Edit Deal Notes Modal */}
      <Modal
        isOpen={Boolean(notesDeal)}
        onClose={() => setNotesDeal(null)}
        title={notesDeal ? `${notesDeal.customer} — ${notesDeal.company}` : 'Deal Notes'}
        subtitle="Update deal notes and next steps."
      >
        <form onSubmit={handleSaveNotes} className="space-y-4">
          <textarea
            rows={4}
            value={notesDraft}
            onChange={(e) => setNotesDraft(e.target.value)}
            placeholder="Write deal notes..."
            className="w-full rounded-2xl border border-neutral-200 p-3.5 text-sm outline-none focus:border-neutral-950"
          />
          <div className="flex justify-end gap-3">
            <Button type="button" variant="ghost" onClick={() => setNotesDeal(null)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary">
              Save Notes
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
