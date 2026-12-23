import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Deal, DealStage } from '../types/deal';

const initialDeals: Deal[] = [
  {
    id: 'deal-1',
    title: 'Annual CRM Rollout (18 Seats)',
    customer: 'Aarav Mehta',
    company: 'KiteFlow Logistics',
    value: 14500,
    probability: 70,
    expectedCloseDate: 'Dec 28, 2026',
    owner: 'Riya Sharma',
    notes: 'Requested custom onboarding timeline for 18 sales reps.',
    stage: 'Proposal',
  },
  {
    id: 'deal-2',
    title: 'WhatsApp Automation Suite',
    customer: 'Elena Rostova',
    company: 'Northstar Studio',
    value: 8200,
    probability: 45,
    expectedCloseDate: 'Jan 05, 2027',
    owner: 'Kabir Verma',
    notes: 'Interested in automated WhatsApp follow-up sequences.',
    stage: 'Qualified',
  },
  {
    id: 'deal-3',
    title: 'Enterprise Sales Hub',
    customer: 'Marcus Vance',
    company: 'Apex Hardware',
    value: 22000,
    probability: 85,
    expectedCloseDate: 'Dec 30, 2026',
    owner: 'Riya Sharma',
    notes: 'Finalizing annual seat count and legal review.',
    stage: 'Negotiation',
  },
  {
    id: 'deal-4',
    title: 'Starter Team Workspace',
    customer: 'Priya Nair',
    company: 'Verdant Foods',
    value: 6400,
    probability: 20,
    expectedCloseDate: 'Jan 14, 2027',
    owner: 'Ananya Rao',
    notes: 'Referred by KiteFlow Logistics. Discovery call scheduled.',
    stage: 'New',
  },
  {
    id: 'deal-5',
    title: 'Phase 1 CRM Deployment',
    customer: 'Daniel Chen',
    company: 'Lumina Health',
    value: 19800,
    probability: 100,
    expectedCloseDate: 'Dec 20, 2026',
    owner: 'Kabir Verma',
    notes: 'Signed off on Phase 1 rollout for 25 seats.',
    stage: 'Won',
  },
  {
    id: 'deal-6',
    title: 'Retail Pipeline Setup',
    customer: 'Sofia Alvarez',
    company: 'Solis Interiors',
    value: 11200,
    probability: 65,
    expectedCloseDate: 'Jan 09, 2027',
    owner: 'Ananya Rao',
    notes: 'Sent proposal deck; waiting on CFO sign-off.',
    stage: 'Proposal',
  },
  {
    id: 'deal-7',
    title: 'Regional Sales Pod',
    customer: 'Meera Patel',
    company: 'Veloce Commerce',
    value: 16500,
    probability: 100,
    expectedCloseDate: 'Dec 18, 2026',
    owner: 'Riya Sharma',
    notes: 'Closed expansion deal for regional sales pod.',
    stage: 'Won',
  },
  {
    id: 'deal-8',
    title: 'Legacy CRM Migration',
    customer: 'Liam O’Connor',
    company: 'Harbor Freight Tech',
    value: 4500,
    probability: 0,
    expectedCloseDate: 'Dec 15, 2026',
    owner: 'Kabir Verma',
    notes: 'Postponed migration until Q2 next year.',
    stage: 'Lost',
  },
];

export type NewDealInput = Omit<Deal, 'id'>;

interface DealState {
  deals: Deal[];
  addDeal: (deal: NewDealInput) => void;
  moveDeal: (id: string, stage: DealStage) => void;
  updateDealNotes: (id: string, notes: string) => void;
  deleteDeal: (id: string) => void;
}

export const useDealStore = create<DealState>()(
  persist(
    (set) => ({
      deals: initialDeals,

      addDeal: (deal) => {
        const newDeal: Deal = {
          ...deal,
          id: `deal-${Date.now()}`,
          value: Number(deal.value) || 0,
          probability: Number(deal.probability) || 0,
        };
        set((state) => ({ deals: [newDeal, ...state.deals] }));
      },

      moveDeal: (id, stage) => {
        set((state) => ({
          deals: state.deals.map((d) => {
            if (d.id !== id) return d;
            const nextProb =
              stage === 'Won'
                ? 100
                : stage === 'Lost'
                ? 0
                : d.probability === 0 || d.probability === 100
                ? stage === 'New'
                  ? 20
                  : stage === 'Qualified'
                  ? 45
                  : stage === 'Proposal'
                  ? 70
                  : 85
                : d.probability;
            return { ...d, stage, probability: nextProb };
          }),
        }));
      },

      updateDealNotes: (id, notes) => {
        set((state) => ({
          deals: state.deals.map((d) => (d.id === id ? { ...d, notes } : d)),
        }));
      },

      deleteDeal: (id) => {
        set((state) => ({
          deals: state.deals.filter((d) => d.id !== id),
        }));
      },
    }),
    {
      name: 'salespulse-deals-storage',
    }
  )
);
