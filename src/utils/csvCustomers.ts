import type { Customer } from '../types/customer';

const escapeCsv = (val: string | number): string => {
  const str = String(val ?? '');
  if (str.includes(',') || str.includes('"') || str.includes('\n')) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
};

export const exportCustomersToCsv = (
  customers: Customer[],
  filename = 'salespulse-customers.csv'
) => {
  const headers = [
    'Name',
    'Company',
    'Industry',
    'Status',
    'Lifetime Value',
    'Account Owner',
    'Primary Email',
    'Primary Phone',
    'City',
    'Country',
    'Tags',
  ];

  const rows = customers.map((c) => {
    const primary = c.contacts.find((cp) => cp.isPrimary) || c.contacts[0];
    return [
      escapeCsv(c.name),
      escapeCsv(c.company),
      escapeCsv(c.industry),
      escapeCsv(c.status),
      escapeCsv(c.lifetimeValue),
      escapeCsv(c.accountOwner),
      escapeCsv(primary?.email || ''),
      escapeCsv(primary?.phone || ''),
      escapeCsv(c.address.city),
      escapeCsv(c.address.country),
      escapeCsv(c.tags.join('; ')),
    ];
  });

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
