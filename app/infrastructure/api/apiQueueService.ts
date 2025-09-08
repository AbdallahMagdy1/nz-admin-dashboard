// src/infrastructure/api/apiQueueService.ts
interface QueuedRequest {
  id: string;
  execute: () => Promise<any>;
  resolve: (value: any) => void;
  reject: (reason: any) => void;
}

export class ApiQueueService {
  private static instance: ApiQueueService;
  private queue: QueuedRequest[] = [];
  private isProcessing = false;
  private readonly DELAY_BETWEEN_REQUESTS = 50; // 50ms delay
  private clientTimestamps: Map<string, number> = new Map();

  private constructor() {}

  static getInstance(): ApiQueueService {
    if (!ApiQueueService.instance) {
      ApiQueueService.instance = new ApiQueueService();
    }
    return ApiQueueService.instance;
  }

  async addToQueue<T>(clientCode: string, request: () => Promise<T>): Promise<T> {
    const requestId = `${clientCode}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    
    return new Promise<T>((resolve, reject) => {
      this.queue.push({
        id: requestId,
        execute: request,
        resolve,
        reject
      });

      this.processQueue();
    });
  }

  private async processQueue(): Promise<void> {
    if (this.isProcessing || this.queue.length === 0) {
      return;
    }

    this.isProcessing = true;

    while (this.queue.length > 0) {
      const request = this.queue.shift();
      if (!request) continue;

      try {
        // Check if we need to delay this request based on client code
        const lastRequestTime = this.clientTimestamps.get(this.getClientCodeFromId(request.id));
        const currentTime = Date.now();
        
        if (lastRequestTime && currentTime - lastRequestTime < this.DELAY_BETWEEN_REQUESTS) {
          const delayTime = this.DELAY_BETWEEN_REQUESTS - (currentTime - lastRequestTime);
          await this.delay(delayTime);
        }

        const result = await request.execute();
        request.resolve(result);
        
        // Update the timestamp for this client
        this.clientTimestamps.set(this.getClientCodeFromId(request.id), Date.now());
      } catch (error) {
        request.reject(error);
      }

      // Small delay between processing different requests
      await this.delay(10);
    }

    this.isProcessing = false;
  }

  private getClientCodeFromId(requestId: string): string {
    return requestId.split('-')[0];
  }

  private delay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  clearClientQueue(clientCode: string): void {
    this.queue = this.queue.filter(req => !req.id.startsWith(`${clientCode}-`));
  }

  getQueueSize(): number {
    return this.queue.length;
  }
}