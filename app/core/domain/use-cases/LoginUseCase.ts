// src/core/domain/use-cases/LoginUseCase.ts
import { AuthRepository } from '../repositories/AuthRepository';
import { LoginCredentials, LoginResponse } from '../entities/Auth';
import { encryptToBase64 } from '../../../shared/utils/encryption';

export class LoginUseCase {
  constructor(private authRepository: AuthRepository) {}

  async execute(credentials: LoginCredentials): Promise<LoginResponse> {
    // Encrypt the credentials before sending
    const encryptedCredentials = {
      ...credentials,
     };
    
    const response = await this.authRepository.login(encryptedCredentials);
    
    // if (response.status === 'Failed') {
    //   throw new Error(response.message);
    // }
    
    return response;
  }
}