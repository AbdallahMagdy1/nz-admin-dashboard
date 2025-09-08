// src/presentation/hooks/useSalesData.ts
'use client';
import { useState, useEffect, useCallback, useMemo } from 'react';
import { SalesService, TopSalesItem, OpenCashTray } from '../../infrastructure/api/salesService';
import { useAuth } from './useAuth';

interface UseSalesDataReturn {
  topSalesItems: TopSalesItem[];
  openCashTrays: OpenCashTray[];
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
}

export const useSalesData = (selectedYear: number, selectedMonth: number): UseSalesDataReturn => {
  const [topSalesItems, setTopSalesItems] = useState<TopSalesItem[]>([]);
  const [openCashTrays, setOpenCashTrays] = useState<OpenCashTray[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { userData } = useAuth();

  const salesService = useMemo(() => new SalesService(), []);

  const fetchSalesData = useCallback(async () => {
    if (!userData) return;
    
    setLoading(true);
    setError(null);
    
    try {
      // Fetch top sales items first
      const topItems = await salesService.getTopSalesItems(
        userData.clientCode || '',
        userData.UserName,
        userData.EmpPassword,
        userData.SessionId,
        selectedYear,
        selectedMonth
      );
      setTopSalesItems(topItems);
      
      // Then fetch open cash trays
      const cashTrays = await salesService.getOpenCashTrays(
        userData.clientCode || '',
        userData.UserName,
        userData.EmpPassword,
        userData.SessionId
      );
      setOpenCashTrays(cashTrays);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch sales data');
    } finally {
      setLoading(false);
    }
  }, [userData, selectedYear, selectedMonth, salesService]);

  useEffect(() => {
    fetchSalesData();
  }, [fetchSalesData]);

  return {
    topSalesItems,
    openCashTrays,
    loading,
    error,
    refetch: fetchSalesData
  };
};