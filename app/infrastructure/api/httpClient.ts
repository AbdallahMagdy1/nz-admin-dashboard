// src/infrastructure/api/enhancedHttpClient.ts
import { ApiQueueService } from './apiQueueService';

export class EnhancedHttpClient {
  private apiQueue: ApiQueueService;

  constructor() {
    this.apiQueue = ApiQueueService.getInstance();
  }

  async post<T>(endpoint: string, data: any, clientCode: string): Promise<T> {
    const fullUrl = `http://69.62.113.220:8000/api/${endpoint}`;
    
    console.log('Queueing POST request to:', fullUrl);
    console.log('Request payload:', data);

    return this.apiQueue.addToQueue(clientCode, async () => {
      let response: Response;

      try {
        response = await fetch(fullUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(data),
        });

        const responseClone = response.clone();

        if (!response.ok) {
          const errorText = await responseClone.text();
          console.error('API Error Response:', errorText);
          throw new Error(`HTTP error! status: ${response.status}, message: ${errorText}`);
        }

        const responseData = await response.json();
        console.log('Response data:', responseData);
        return responseData;

      } catch (error) {
        console.error('Request failed:', error);
        
        // Handle connection string initialization error specifically
        if (error instanceof Error && error.message.includes('ConnectionString property has not been initialized')) {
          console.warn('Connection string initialization error - retrying after delay');
          // Add a longer delay for this specific error
          await this.delay(10);
          // Retry the request once
          return this.post<T>(endpoint, data, clientCode);
        }
        
        throw error;
      }
    });
  }

  private delay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}