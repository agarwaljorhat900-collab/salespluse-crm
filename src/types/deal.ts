export type DealStage =
  | 'New'
  | 'Qualified'
  | 'Proposal'
  | 'Negotiation'
  | 'Won'
  | 'Lost';

export interface Deal {
  id: string;
  title: string;
  customer: string;
  company: string;
  value: number;
  probability: number;
  expectedCloseDate: string;
  owner: string;
  notes: string;
  stage: DealStage;
}
