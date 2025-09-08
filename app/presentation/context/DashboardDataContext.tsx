// app/contexts/DashboardDataContext.tsx
'use client';

import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { useDashboardData } from '../hooks/useDashboardData';
import { useAuth } from '../hooks/useAuth';

interface DashboardDataContextType {
  revenueData: any[];
  expensesData: any[];
  topSalesItems: any[];
  openCashTrays: any[];
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
  lastFetched: Date | null;
  selectedYear: number;
  selectedMonth: number;
  setSelectedYear: (year: number) => void;
  setSelectedMonth: (month: number) => void;
}

const DashboardDataContext = createContext<DashboardDataContextType | undefined>(undefined);

export const useDashboardDataContext = () => {
  const context = useContext(DashboardDataContext);
  if (!context) {
    throw new Error('useDashboardDataContext must be used within a DashboardDataProvider');
  }
  return context;
};

interface DashboardDataProviderProps {
  children: React.ReactNode;
}

export const DashboardDataProvider: React.FC<DashboardDataProviderProps> = ({ children }) => {
  const { userData } = useAuth();
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth() + 1);
  const [lastFetched, setLastFetched] = useState<Date | null>(null);
  
  const {
    revenueData,
    expensesData,
    topSalesItems,
    openCashTrays,
    loading,
    error,
    refetch: originalRefetch,
    clearCache,
  } = useDashboardData(selectedYear, selectedMonth);

  // Cache data for 5 minutes
  const CACHE_DURATION = 5 * 60 * 1000;
  const [cachedData, setCachedData] = useState<Omit<DashboardDataContextType, 
    'refetch' | 'lastFetched' | 'selectedYear' | 'selectedMonth' | 'setSelectedYear' | 'setSelectedMonth'
  > | null>(null);

  // Check if cache is still valid
  const isCacheValid = useCallback(() => {
    if (!lastFetched || !cachedData) return false;
    return Date.now() - lastFetched.getTime() < CACHE_DURATION;
  }, [lastFetched, cachedData]);

  // Enhanced refetch function that updates cache
  const refetch = useCallback(async () => {
    clearCache();
    await originalRefetch();
    setLastFetched(new Date());
    
    // Update cache with new data
    setCachedData({
      revenueData,
      expensesData,
      topSalesItems,
      openCashTrays,
      loading,
      error,
    });
  }, [originalRefetch, clearCache, revenueData, expensesData, topSalesItems, openCashTrays, loading, error]);

  // Initialize or update cache when data changes
  useEffect(() => {
    if (userData && revenueData.length > 0) {
      setCachedData({
        revenueData,
        expensesData,
        topSalesItems,
        openCashTrays,
        loading,
        error,
      });
      setLastFetched(new Date());
    }
  }, [userData, revenueData, expensesData, topSalesItems, openCashTrays, loading, error]);

  // Determine which data to use (cached or fresh)
  const dataToUse = isCacheValid() && cachedData ? cachedData : {
    revenueData,
    expensesData,
    topSalesItems,
    openCashTrays,
    loading,
    error,
  };

  return (
    <DashboardDataContext.Provider
      value={{
        ...dataToUse,
        refetch,
        lastFetched,
        selectedYear,
        selectedMonth,
        setSelectedYear,
        setSelectedMonth,
      }}
    >
      {children}
    </DashboardDataContext.Provider>
  );
};