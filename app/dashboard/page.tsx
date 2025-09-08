// src/app/dashboard/page.tsx
'use client';
import { useCallback } from 'react';
import { useDashboardDataContext } from '../presentation/context/DashboardDataContext';
import YearMonthSelector from '../presentation/components/dashboard/YearMonthSelector';
import AnalyticsCharts from '../presentation/components/dashboard/AnalyticsCharts';
import ErrorContainer from '../presentation/components/ui/Error-container';
import { TopSalesTable } from '../presentation/components/dashboard/TopSalesTable';
import { OpenCashTraysTable } from '../presentation/components/dashboard/OpenCashTraysTable';
import DashboardSkeleton from '../presentation/components/dashboard/DashboardSkeleton';

export default function DashboardPage() {
  const {
    revenueData,
    expensesData,
    topSalesItems,
    openCashTrays,
    loading,
    error,
    refetch,
    selectedYear,
    selectedMonth,
    setSelectedYear,
    setSelectedMonth,
  } = useDashboardDataContext();

  // Handle year/month changes
  const handleYearChange = useCallback((year: number) => {
    setSelectedYear(year);
  }, [setSelectedYear]);

  const handleMonthChange = useCallback((month: number) => {
    setSelectedMonth(month);
  }, [setSelectedMonth]);

  // Show loading state
  if (loading && !revenueData.length) {
    return <DashboardSkeleton />;
  }

  // Show error state
  if (error && !loading) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-gray-50 dark:bg-gray-900">
        <ErrorContainer
          error={error}
          onRetry={refetch}
        />
      </div>
    );
  }

  return (
    <div className="space-y-6 px-5">
      <YearMonthSelector
        selectedYear={selectedYear}
        selectedMonth={selectedMonth}
        onYearChange={handleYearChange}
        onMonthChange={handleMonthChange}
        isLoading={loading}
        revenueData={revenueData}
        expensesData={expensesData}
      />

      {loading ? (
        <DashboardSkeleton />
      ) : (
        <>
          <AnalyticsCharts
            revenueData={revenueData}
            expensesData={expensesData}
            selectedYear={selectedYear}
          />
          
          <TopSalesTable
            data={topSalesItems}
            loading={loading}
          />

          <OpenCashTraysTable
            data={openCashTrays}
            loading={loading}
          />
        </>
      )}
    </div>
  );
}