// src/infrastructure/api/analyticsService.ts
import { EnhancedHttpClient } from './httpClient';

export interface RevenueProfitData {
  DDate: number;
  TSales: number;
  TProfite: number;
  Result: string;
}

export interface ExpensesData {
  DocMonth: number;
  expensis: number;
  Result: string;
}

export interface AnalyticsResponse {
  status: string;
  data: string;
  message?: string;
}

// Cache interface
interface AnalyticsCache {
  revenueProfit: Map<string, RevenueProfitData[]>;
  expenses: Map<string, ExpensesData[]>;
  timestamp: Map<string, number>;
}

export class AnalyticsService {
  private httpClient: EnhancedHttpClient;
  private cache: AnalyticsCache;
  private CACHE_DURATION = 5 * 60 * 1000; // 5 minutes cache

  constructor() {
    this.httpClient = new EnhancedHttpClient();
    this.cache = {
      revenueProfit: new Map(),
      expenses: new Map(),
      timestamp: new Map()
    };
  }

  private getCacheKey(clientCode: string, year: number, type: string): string {
    return `${clientCode}-${year}-${type}`;
  }

  private isCacheValid(key: string): boolean {
    const cachedTime = this.cache.timestamp.get(key);
    if (!cachedTime) return false;
    return Date.now() - cachedTime < this.CACHE_DURATION;
  }

  async getRevenueProfitPerTime(clientCode: string, sessionId: number, year: number): Promise<RevenueProfitData[]> {
    const cacheKey = this.getCacheKey(clientCode, year, 'revenue');
    
    // Return cached data if valid
    if (this.isCacheValid(cacheKey)) {
      return this.cache.revenueProfit.get(cacheKey) || [];
    }

    const payload = {
      rqm: {
        clientCode: clientCode.trim(),
        userName: '',
        password: '',
        encrypted: 0,
        compressed: 0,
        sessionId
      },
      year
    };

    try {
      const response = await this.httpClient.post<AnalyticsResponse>(
        'StockAlnour/GetRptrevenueProfitPerTime', 
        payload,
        clientCode
      );

      if (response.status === 'Success') {
        try {
          const data = JSON.parse(response.data);
          
          // Validate and transform the data
          const validatedData = this.validateRevenueData(data);
          
          // Cache the results
          this.cache.revenueProfit.set(cacheKey, validatedData);
          this.cache.timestamp.set(cacheKey, Date.now());
          
          return validatedData;
        } catch (parseError) {
          console.error('Revenue data parsing error:', parseError);
          throw new Error('Failed to parse revenue data');
        }
      }

      throw new Error(response.message || 'Failed to fetch revenue profit data');
    } catch (error) {
      console.error('Revenue API error:', error);
      throw error;
    }
  }

  private validateRevenueData(data: any): RevenueProfitData[] {
    if (!Array.isArray(data)) {
      throw new Error('Invalid revenue data format: expected array');
    }

    return data.map(item => ({
      DDate: Number(item.DDate) || 0,
      TSales: Number(item.TSales) || 0,
      TProfite: Number(item.TProfite) || 0,
      Result: item.Result || ''
    }));
  }

  async getExpenses(clientCode: string, sessionId: number, year: number): Promise<ExpensesData[]> {
    const cacheKey = this.getCacheKey(clientCode, year, 'expenses');
    
    if (this.isCacheValid(cacheKey)) {
      return this.cache.expenses.get(cacheKey) || [];
    }

    const payload = {
      rqm: {
        clientCode: clientCode.trim(),
        userName: '',
        password: '',
        encrypted: 0,
        compressed: 0,
        sessionId
      },
      year
    };

    try {
      const response = await this.httpClient.post<AnalyticsResponse>(
        'StockAlnour/GetRptExpenses', 
        payload,
        clientCode
      );

      if (response.status === 'Success') {
        try {
          const data = JSON.parse(response.data);
          const validatedData = this.validateExpensesData(data);
          
          this.cache.expenses.set(cacheKey, validatedData);
          this.cache.timestamp.set(cacheKey, Date.now());
          
          return validatedData;
        } catch (parseError) {
          console.error('Expenses data parsing error:', parseError);
          throw new Error('Failed to parse expenses data');
        }
      }

      throw new Error(response.message || 'Failed to fetch expenses data');
    } catch (error) {
      console.error('Expenses API error:', error);
      throw error;
    }
  }

  private validateExpensesData(data: any): ExpensesData[] {
    if (!Array.isArray(data)) {
      throw new Error('Invalid expenses data format: expected array');
    }

    return data.map(item => ({
      DocMonth: Number(item.DocMonth) || 0,
      expensis: Number(item.expensis) || 0,
      Result: item.Result || ''
    }));
  }

  // Clear cache method
  clearCache(): void {
    this.cache.revenueProfit.clear();
    this.cache.expenses.clear();
    this.cache.timestamp.clear();
  }
}