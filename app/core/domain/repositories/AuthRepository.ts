// src/core/domain/repositories/AuthRepository.ts
import { LoginCredentials, LoginResponse } from '../entities/Auth';

export interface AuthRepository {
  login(credentials: LoginCredentials): Promise<LoginResponse>;
}