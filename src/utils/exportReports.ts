import { jsPDF } from 'jspdf';
import * as XLSX from 'xlsx';
import analyticsData from '../data/mockAnalyticsData.json';

export const exportAnalyticsToPdf = () => {
  const doc = new jsPDF();

  doc.setFontSize(18);
  doc.text('SalesPulse CRM — Analytics & Monthly Report', 14, 20);

  doc.setFontSize(10);
  doc.setTextColor(100);
  doc.text(`Generated on ${new Date().toLocaleDateString()}`, 14, 27);

  doc.setTextColor(20);
  doc.setFontSize(12);
  doc.text('Executive Summary', 14, 38);

  doc.setFontSize(10);
  doc.text(`Total Revenue: $${analyticsData.summary.totalRevenue.toLocaleString()} (${analyticsData.summary.revenueGrowth})`, 14, 46);
  doc.text(`Conversion Rate: ${analyticsData.summary.conversionRate}% (${analyticsData.summary.conversionDelta})`, 14, 52);
  doc.text(`Deals Closed: ${analyticsData.summary.dealsClosed}`, 14, 58);

  doc.setFontSize(12);
  doc.text('Monthly Revenue & Conversion', 14, 72);

  let y = 80;
  doc.setFontSize(9);
  doc.text('Month     Revenue       Forecast      Leads     Deals Won     Conv %', 14, y);
  y += 6;

  analyticsData.monthlyReports.forEach((m) => {
    doc.text(
      `${m.month.padEnd(10)}$${m.revenue.toLocaleString().padEnd(13)}$${m.forecast
        .toLocaleString()
        .padEnd(13)}${String(m.leads).padEnd(10)}${String(m.dealsWon).padEnd(14)}${m.conversionRate}%`,
      14,
      y
    );
    y += 6;
  });

  y += 8;
  doc.setFontSize(12);
  doc.text('User Performance', 14, y);
  y += 8;

  doc.setFontSize(9);
  analyticsData.userPerformance.forEach((u) => {
    doc.text(
      `${u.user} (${u.role}) — Revenue: $${u.revenue.toLocaleString()} | Deals: ${u.dealsWon} | Win Rate: ${u.winRate}%`,
      14,
      y
    );
    y += 6;
  });

  doc.save('salespulse-analytics-report.pdf');
};

export const exportAnalyticsToExcel = () => {
  const wb = XLSX.utils.book_new();

  const monthlySheet = XLSX.utils.json_to_sheet(analyticsData.monthlyReports);
  XLSX.utils.book_append_sheet(wb, monthlySheet, 'Monthly Reports');

  const sourcesSheet = XLSX.utils.json_to_sheet(analyticsData.leadSources);
  XLSX.utils.book_append_sheet(wb, sourcesSheet, 'Lead Sources');

  const userSheet = XLSX.utils.json_to_sheet(analyticsData.userPerformance);
  XLSX.utils.book_append_sheet(wb, userSheet, 'User Performance');

  XLSX.writeFile(wb, 'salespulse-analytics-report.xlsx');
};

export const exportAnalyticsToCsv = () => {
  const headers = ['Month', 'Revenue', 'Forecast', 'Leads', 'Deals Won', 'Conversion Rate (%)'];
  const rows = analyticsData.monthlyReports.map((m) => [
    m.month,
    m.revenue,
    m.forecast,
    m.leads,
    m.dealsWon,
    m.conversionRate,
  ]);
  const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'salespulse-monthly-reports.csv';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
};
