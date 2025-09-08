// src/presentation/components/dashboard/AnalyticsCharts.tsx
import AnalyticsChartsClient from './AnalyticsChartsClient';
import { RevenueProfitData, ExpensesData } from '../../../infrastructure/api/analyticsService';

interface AnalyticsChartsProps {
  revenueData: RevenueProfitData[];
  expensesData: ExpensesData[];
  selectedYear: number;
}

type MonthlyDatum = {
  month: number;
  monthName: string;
  sales: number;
  expenses: number;
  profit: number;
};

const SALES_COLOR = '#10B981';
const EXPENSES_COLOR = '#EF4444';
const PROFIT_COLOR = '#3B82F6';

export default function AnalyticsCharts({
  revenueData,
  expensesData,
  selectedYear,
}: AnalyticsChartsProps) {
  // build 12 months
  const monthlySalesData: MonthlyDatum[] = Array.from({ length: 12 }, (_, i) => {
    const month = i + 1;
    const sales = revenueData
      .filter((item) => item.DDate === month)
      .reduce((total, item) => total + item.TSales, 0);

    // NOTE: keeping your original field names (`DocMonth`, `expensis`)
    const expenses = expensesData.find((item) => item.DocMonth === month)?.expensis || 0;
    const profit = sales - expenses;

    return {
      month,
      sales: Number(sales.toFixed(2)),
      expenses: Number(expenses.toFixed(2)),
      profit: Number(profit.toFixed(2)),
      monthName: [
        'يناير',
        'فبراير',
        'مارس',
        'أبريل',
        'مايو',
        'يونيو',
        'يوليو',
        'أغسطس',
        'سبتمبر',
        'أكتوبر',
        'نوفمبر',
        'ديسمبر',
      ][month - 1],
    };
  });

  const totalSales = monthlySalesData.reduce((sum, m) => sum + m.sales, 0);
  const totalExpenses = monthlySalesData.reduce((sum, m) => sum + m.expenses, 0);
  const totalProfit = totalSales - totalExpenses;

  const summaryData = [
    { name: 'المبيعات', value: totalSales, color: SALES_COLOR },
    { name: 'المصروفات', value: totalExpenses, color: EXPENSES_COLOR },
    {
      name: 'صافي الربح',
      value: totalProfit,
      color: totalProfit >= 0 ? PROFIT_COLOR : EXPENSES_COLOR,
    },
  ];

  return (
    <AnalyticsChartsClient
      data={monthlySalesData}
      summaryData={summaryData}
      selectedYear={selectedYear}
    />
  );
}
