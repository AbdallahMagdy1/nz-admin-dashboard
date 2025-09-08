// src/presentation/hooks/useAnalytics.ts
'use client';
import { useState, useEffect, useCallback, useMemo } from 'react';
import { AnalyticsService, RevenueProfitData, ExpensesData } from '../../infrastructure/api/analyticsService';
import { useAuth } from './useAuth';

interface UseAnalyticsReturn {
  revenueData: RevenueProfitData[];
  expensesData: ExpensesData[];
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
}

// Retry function for connection string errors
const fetchWithRetry = async (
  fetchFunction: () => Promise<any>,
  maxRetries = 3,
  delayMs = 100
): Promise<any> => {
  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      return await fetchFunction();
    } catch (error) {
      if (error instanceof Error && 
          error.message.includes('ConnectionString property has not been initialized') &&
          attempt < maxRetries) {
        console.warn(`Connection string error on attempt ${attempt}, retrying in ${delayMs}ms`);
        await new Promise(resolve => setTimeout(resolve, delayMs * attempt));
        continue;
      }
      throw error;
    }
  }
};

export const useAnalytics = (selectedYear: number): UseAnalyticsReturn => {
  const [revenueData, setRevenueData] = useState<RevenueProfitData[]>([]);
  const [expensesData, setExpensesData] = useState<ExpensesData[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { userData } = useAuth();

  const analyticsService = useMemo(() => new AnalyticsService(), []);

  const fetchData = useCallback(async () => {
    if (!userData) return;

    setLoading(true);
    setError(null);

    try {
      // Fetch revenue data with retry
      const revenue = await fetchWithRetry(() => 
        analyticsService.getRevenueProfitPerTime(
          userData.clientCode || '',
          userData.SessionId,
          selectedYear
        )
      );
      setRevenueData(revenue);

      // Then fetch expenses data with retry
      const expenses = await fetchWithRetry(() => 
        analyticsService.getExpenses(
          userData.clientCode || '',
          userData.SessionId,
          selectedYear
        )
      );
      setExpensesData(expenses);

    } catch (err) {
      console.error('Error fetching analytics data:', err);
      setError(err instanceof Error ? err.message : 'Failed to fetch analytics data');
    } finally {
      setLoading(false);
    }
  }, [userData, selectedYear, analyticsService]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return {
    revenueData,
    expensesData,
    loading,
    error,
    refetch: fetchData
  };
};