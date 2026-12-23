import type { LeadFormInput } from '../store/useCrmStore';
import type { Lead, LeadPriority, LeadSource, LeadStage } from '../types/crm';

const VALID_STAGES: LeadStage[] = [
  'New',
  'Contacted',
  'Qualified',
  'Proposal',
  'Negotiation',
  'Won',
  'Lost',
];

const VALID_SOURCES: LeadSource[] = [
  'Website',
  'Facebook',
  'Instagram',
  'WhatsApp',
  'Referral',
  'Manual',
];

const VALID_PRIORITIES: LeadPriority[] = ['High', 'Medium', 'Low'];

const escapeCsv = (val: string | number): string => {
  const str = String(val ?? '');
  if (str.includes(',') || str.includes('"') || str.includes('\n')) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
};

export const exportLeadsToCsv = (leads: Lead[], filename = 'salespulse-leads.csv') => {
  const headers = [
    'Name',
    'Company',
    'Email',
    'Phone',
    'Expected Revenue',
    'Status',
    'Priority',
    'Source',
    'Assigned To',
    'Next Follow-up',
    'Tags',
  ];

  const rows = leads.map((l) => [
    escapeCsv(l.name),
    escapeCsv(l.company),
    escapeCsv(l.email),
    escapeCsv(l.phone),
    escapeCsv(l.value),
    escapeCsv(l.stage),
    escapeCsv(l.priority),
    escapeCsv(l.source),
    escapeCsv(l.owner),
    escapeCsv(l.nextFollowUp),
    escapeCsv(l.tags.join('; ')),
  ]);

  const csvContent = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

const splitCsvLine = (line: string): string[] => {
  const result: string[] = [];
  let current = '';
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === ',' && !inQuotes) {
      result.push(current.trim());
      current = '';
    } else {
      current += ch;
    }
  }
  result.push(current.trim());
  return result;
};

export const parseLeadsCsv = (csvText: string): LeadFormInput[] => {
  const lines = csvText
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);

  if (lines.length < 2) return [];

  const headerCells = splitCsvLine(lines[0]).map((h) => h.toLowerCase());
  const idx = (names: string[]) =>
    headerCells.findIndex((h) => names.some((n) => h.includes(n)));

  const nameIdx = idx(['name']);
  const companyIdx = idx(['company', 'org']);
  const emailIdx = idx(['email']);
  const phoneIdx = idx(['phone', 'mobile']);
  const valueIdx = idx(['revenue', 'value', 'amount']);
  const stageIdx = idx(['status', 'stage']);
  const priorityIdx = idx(['priority']);
  const sourceIdx = idx(['source']);
  const ownerIdx = idx(['owner', 'assign']);
  const followUpIdx = idx(['follow']);
  const tagsIdx = idx(['tag']);

  const parsed: LeadFormInput[] = [];

  for (let i = 1; i < lines.length; i++) {
    const cols = splitCsvLine(lines[i]);
    const name = (nameIdx >= 0 ? cols[nameIdx] : cols[0]) || '';
    if (!name) continue;

    const rawStage = stageIdx >= 0 ? cols[stageIdx] : 'New';
    const rawSource = sourceIdx >= 0 ? cols[sourceIdx] : 'Manual';
    const rawPriority = priorityIdx >= 0 ? cols[priorityIdx] : 'Medium';

    const stage = VALID_STAGES.find((s) => s.toLowerCase() === rawStage.toLowerCase()) || 'New';
    const source =
      VALID_SOURCES.find((s) => s.toLowerCase() === rawSource.toLowerCase()) || 'Manual';
    const priority =
      VALID_PRIORITIES.find((p) => p.toLowerCase() === rawPriority.toLowerCase()) || 'Medium';

    const rawTags = tagsIdx >= 0 ? cols[tagsIdx] : '';
    const tags = rawTags
      ? rawTags
          .split(/[;|]/)
          .map((t) => t.trim())
          .filter(Boolean)
      : ['CSV Import'];

    parsed.push({
      name,
      company: (companyIdx >= 0 ? cols[companyIdx] : cols[1]) || 'Independent',
      email: (emailIdx >= 0 ? cols[emailIdx] : cols[2]) || 'lead@example.com',
      phone: (phoneIdx >= 0 ? cols[phoneIdx] : cols[3]) || '+1 000 000 0000',
      value: Number((valueIdx >= 0 ? cols[valueIdx] : cols[4])?.replace(/[^0-9.]/g, '')) || 0,
      stage,
      priority,
      source,
      owner: (ownerIdx >= 0 ? cols[ownerIdx] : 'Riya Sharma') || 'Riya Sharma',
      nextFollowUp: (followUpIdx >= 0 ? cols[followUpIdx] : 'Tomorrow, 11:00 AM') || 'Tomorrow',
      tags,
    });
  }

  return parsed;
};
