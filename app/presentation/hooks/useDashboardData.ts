// src/presentation/hooks/useDashboardData.ts
'use client';
import { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { AnalyticsService, RevenueProfitData, ExpensesData } from '../../infrastructure/api/analyticsService';
import { SalesService, TopSalesItem, OpenCashTray } from '../../infrastructure/api/salesService';
import { useAuth } from './useAuth';

interface UseDashboardDataReturn {
  revenueData: RevenueProfitData[];
  expensesData: ExpensesData[];
  topSalesItems: TopSalesItem[];
  openCashTrays: OpenCashTray[];
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
  clearCache: () => void;
}

// Retry function for connection string errors
const fetchWithRetry = async (
  fetchFunction: () => Promise<any>,
  maxRetries = 3,
  delayMs = 5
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

export const useDashboardData = (selectedYear: number, selectedMonth: number): UseDashboardDataReturn => {
  const [revenueData, setRevenueData] = useState<RevenueProfitData[]>([]);
  const [expensesData, setExpensesData] = useState<ExpensesData[]>([]);
  const [topSalesItems, setTopSalesItems] = useState<TopSalesItem[]>([]);
  const [openCashTrays, setOpenCashTrays] = useState<OpenCashTray[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { userData, isLoading: authLoading } = useAuth();

  const analyticsService = useMemo(() => new AnalyticsService(), []);
  const salesService = useMemo(() => new SalesService(), []);
  
  // Use refs to track the latest data and avoid stale closures
  // Hold a box of data that doesn’t change the screen
  const dataRef = useRef({
    revenueData: [] as RevenueProfitData[],
    expensesData: [] as ExpensesData[], 
    topSalesItems: [] as TopSalesItem[],
    openCashTrays: [] as OpenCashTray[],
  });

  // Update refs when state changes
  useEffect(() => {
    dataRef.current = {
      revenueData,
      expensesData,
      topSalesItems,
      openCashTrays,
    };
  }, [revenueData, expensesData, topSalesItems, openCashTrays]);

  const clearCache = useCallback(() => {
    analyticsService.clearCache();
  }, [analyticsService]);

  const fetchDataByYear = useCallback(async (): Promise<boolean> => {
    if (!userData) return false;

    try {
      // Use Promise.all to fetch revenue and expenses in parallel with retry
      const [revenue, expenses] = await Promise.all([
        fetchWithRetry(() => 
          analyticsService.getRevenueProfitPerTime(
            userData.clientCode || '',
            userData.SessionId,
            selectedYear
          )
        ),
        fetchWithRetry(() => 
          analyticsService.getExpenses(
            userData.clientCode || '',
            userData.SessionId,
            selectedYear
          )
        )
      ]);

      setRevenueData(revenue);
      setExpensesData(expenses);

      return true;
    } catch (err) {
      console.error('Error in fetchDataByYear:', err);
      setError(err instanceof Error ? err.message : 'Failed to fetch year-dependent dashboard data');
      return false;
    }
  }, [userData, selectedYear, analyticsService]);

  const fetchTopSalesItems = useCallback(async (): Promise<boolean> => {
    if (!userData) return false;

    try {
      const topItems = await fetchWithRetry(() => 
        salesService.getTopSalesItems(
          userData.clientCode || '',
          userData.UserName,
          userData.EmpPassword,
          userData.SessionId,
          selectedYear,
          selectedMonth
        )
      );
      
      setTopSalesItems(topItems);
      return true;
    } catch (err) {
      console.error('Error in fetchTopSalesItems:', err);
      setError(err instanceof Error ? err.message : 'Failed to fetch top sales items');
      return false;
    }
  }, [userData, selectedYear, selectedMonth, salesService]);

  const fetchOpenCashTrays = useCallback(async (): Promise<boolean> => {
    if (!userData) return false;

    try {
      const cashTrays = await fetchWithRetry(() => 
        salesService.getOpenCashTrays(
          userData.clientCode || '',
          userData.UserName,
          userData.EmpPassword,
          userData.SessionId
        )
      );
      
      setOpenCashTrays(cashTrays);
      return true;
    } catch (err) {
      console.error('Error in fetchOpenCashTrays:', err);
      setError(err instanceof Error ? err.message : 'Failed to fetch open cash trays');
      return false;
    }
  }, [userData, salesService]);

  const fetchAllData = useCallback(async () => {
    if (!userData) return;

    setLoading(true);
    setError(null);

    try {
      // Execute all API calls in parallel for better performance
      const results = await Promise.allSettled([
        fetchDataByYear(),
        fetchTopSalesItems(),
        fetchOpenCashTrays()
      ]);

      // Check if any requests failed
      const hasErrors = results.some(result => result.status === 'rejected');
      
      if (hasErrors) {
        const errorMessages = results
          .filter((result): result is PromiseRejectedResult => result.status === 'rejected')
          .map(result => result.reason.message || 'Unknown error')
          .join('; ');
        
        setError(`Some data failed to load: ${errorMessages}`);
      }

    } catch (err) {
      console.error('Unexpected error in fetchAllData:', err);
      setError('An unexpected error occurred while fetching data');
    } finally {
      setLoading(false);
    }
  }, [userData, fetchDataByYear, fetchTopSalesItems, fetchOpenCashTrays]);

  // Initial data fetch - only when user is authenticated and not loading
  useEffect(() => {
    if (userData && !authLoading) {
      fetchAllData();
    }
  }, [userData, authLoading, fetchAllData]);

  // Refetch function
  const refetch = useCallback(async () => {
    clearCache();
    await fetchAllData();
  }, [fetchAllData, clearCache]);

  return {
    revenueData,
    expensesData,
    topSalesItems,
    openCashTrays,
    loading: loading || authLoading, // Combine both loading states
    error,
    refetch,
    clearCache
  };
};