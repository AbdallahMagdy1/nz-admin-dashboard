// src/infrastructure/repositories/AuthRepositoryImpl.ts
import { AuthRepository } from '../../core/domain/repositories/AuthRepository';
import { LoginCredentials, LoginResponse } from '../../core/domain/entities/Auth';
import { EnhancedHttpClient } from '../api/httpClient';

export class AuthRepositoryImpl implements AuthRepository {
  private httpClient: EnhancedHttpClient;

  constructor() {
    this.httpClient = new EnhancedHttpClient();
  }

  async login(credentials: LoginCredentials): Promise<LoginResponse> {
    try {
      // The API might expect different field names, adjust accordingly
      const apiPayload = {
        clientCode: credentials.clientCode,
        userName: credentials.userName,
        password: credentials.password,
        empBarCode: credentials.empBarCode,
        empPinCode: credentials.empPinCode,
        deviceID: credentials.deviceID
      };

      console.log('Sending login request:', apiPayload);
      
      const response = await this.httpClient.post<LoginResponse>('Clients/Login', apiPayload);
      return response;
    } catch (error) {
      console.error('Login request failed:', error);
      throw error;
    }
  }
}