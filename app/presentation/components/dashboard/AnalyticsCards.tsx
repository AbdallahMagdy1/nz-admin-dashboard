// src/presentation/components/dashboard/AnalyticsCards.tsx
import AnalyticsCardsClient from './AnalyticsCardsClient';
import { RevenueProfitData, ExpensesData } from '../../../infrastructure/api/analyticsService';

interface AnalyticsCardsProps {
  revenueData: RevenueProfitData[];
  expensesData: ExpensesData[];
  selectedYear: number;
  selectedMonth: number;
  loading: boolean;
}

type CardConfig = {
  title: string;
  value: number;
  containerBgClass: string;   // bg-* class for the card background
  valueClass?: string;        // optional text color for value
};

export const AnalyticsCards = ({
  revenueData,
  expensesData,
  selectedYear,
  selectedMonth,
  loading,
}: AnalyticsCardsProps) => {
  // monthly sales
  const monthlySales = revenueData
    .filter((item) => item.DDate === selectedMonth)
    .reduce((total, item) => total + item.TSales, 0);

  // monthly expenses (keep original fields DocMonth / expensis)
  const monthlyExpenses = expensesData.find((i) => i.DocMonth === selectedMonth)?.expensis ?? 0;

  // profit
  const monthlyProfit = monthlySales - monthlyExpenses;

  const cards: CardConfig[] = [
    { title: 'المبيعات الشهرية', value: monthlySales, containerBgClass: 'bg-green-800' },
    { title: 'المصروفات الشهرية', value: monthlyExpenses, containerBgClass: 'bg-red-800' },
    {
      title: 'صافي الربح',
      value: monthlyProfit,
      containerBgClass: 'bg-blue-800',
      valueClass: monthlyProfit >= 0 ? 'text-green-300' : 'text-red-300',
    },
  ];

  return (
    <AnalyticsCardsClient
      cards={cards}
      selectedYear={selectedYear}
      selectedMonth={selectedMonth}
      loading={loading}
    />
  );
};
