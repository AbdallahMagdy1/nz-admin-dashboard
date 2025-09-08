// src/infrastructure/api/salesService.ts
import { EnhancedHttpClient } from './httpClient';

export interface TopSalesItem {
  ItemName: string;
  TotalAmount: number;
  TotalQnt: number;
  Profit: number;
  Discount: number;
  Result: string;
}

export interface OpenCashTray {
  Serial: number;
  EmpCode: number;
  EmpName: string;
  OpenDate: string;
  OpenTime: string;
  ComputerName: string;
  TotalCash: number;
  TotalOrder: number;
  TotalVisa: number;
  StoreCode: number;
  Result: string;
}

export interface SalesResponse {
    status: string;
    data: string;
    message?: string;
}

// Cache interface
interface SalesCache {
  topSalesItems: Map<string, TopSalesItem[]>;
  openCashTrays: Map<string, OpenCashTray[]>;
  timestamp: Map<string, number>;
}

export class SalesService {
  private httpClient: EnhancedHttpClient;
  private cache: SalesCache;
  private CACHE_DURATION = 5 * 60 * 1000; // 5 minutes cache

  constructor() {
    this.httpClient = new EnhancedHttpClient();
    this.cache = {
      topSalesItems: new Map(),
      openCashTrays: new Map(),
      timestamp: new Map()
    };
  }

  private getCacheKey(clientCode: string, year: number, month: number | null, type: string, sessionId: number): string {
    return `${clientCode}-${year}-${month !== null ? month : ''}-${type}-${sessionId}`;
  }

  private isCacheValid(key: string): boolean {
    const cachedTime = this.cache.timestamp.get(key);
    if (!cachedTime) return false;
    return Date.now() - cachedTime < this.CACHE_DURATION;
  }

  async getTopSalesItems(
    clientCode: string, 
    userName: string, 
    password: string, 
    sessionId: number, 
    year: number, 
    month: number,
    storeCode: number = 1
  ): Promise<TopSalesItem[]> {
    const cacheKey = this.getCacheKey(clientCode, year, month, 'topSales', sessionId);
    
    if (this.isCacheValid(cacheKey)) {
      return this.cache.topSalesItems.get(cacheKey) || [];
    }

    const payload = {
      rqm: {
        clientCode: clientCode.trim(),
        userName,
        password,
        encrypted: 0,
        compressed: 0,
        sessionId
      },
      year,
      month,
      storeCode
    };

    const response = await this.httpClient.post<SalesResponse>(
      'StockAlnour/GetTopSalesItem', 
      payload,
      clientCode
    );
    
    if (response.status === 'Success' && response.data) {
      try {
        const data = JSON.parse(response.data);
        this.cache.topSalesItems.set(cacheKey, data);
        this.cache.timestamp.set(cacheKey, Date.now());
        return data;
      } catch (parseError) {
        throw new Error('Failed to parse top sales items data');
      }
    }
    
    throw new Error(response.message || 'Failed to fetch top sales items');
  }

  async getOpenCashTrays(
    clientCode: string, 
    userName: string, 
    password: string, 
    sessionId: number,
    storeCode: number = 1
  ): Promise<OpenCashTray[]> {
    const cacheKey = this.getCacheKey(clientCode, 0, null, 'openCashTrays', sessionId); // No year/month for open cash trays

    if (this.isCacheValid(cacheKey)) {
      return this.cache.openCashTrays.get(cacheKey) || [];
    }

    const payload = {
      rqm: {
        clientCode: clientCode.trim(),
        userName,
        password,
        encrypted: 0,
        compressed: 0,
        sessionId
      },
      StoreCode: storeCode
    };

    const response = await this.httpClient.post<SalesResponse>(
      'Report/GetCashTrayOpend', 
      payload,
      clientCode
    );
    
    if (response.status === 'Success' && response.data) {
      try {
        const data = JSON.parse(response.data);
        this.cache.openCashTrays.set(cacheKey, data);
        this.cache.timestamp.set(cacheKey, Date.now());
        return data;
      } catch (parseError) {
        throw new Error('Failed to parse open cash trays data');
      }
    }
    
    throw new Error(response.message || 'Failed to fetch open cash trays');
  }

  clearCache(): void {
    this.cache.topSalesItems.clear();
    this.cache.openCashTrays.clear();
    this.cache.timestamp.clear();
  }
}