// src/presentation/hooks/useAuth.ts
'use client';

import { useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import { LoginUseCase } from '../../core/domain/use-cases/LoginUseCase';
import { AuthRepositoryImpl } from '../../infrastructure/repositories/AuthRepositoryImpl';
import { decryptFromBase64 } from '@/app/shared/utils/encryption';

export interface UserData {
  Result: string;
  CheckResult: string;
  EmpCode: number;
  EmpName: string;
  UserName: string;
  EmpPassword: string;
  JobName: string;
  Casher: boolean;
  Account: boolean;
  Logged: boolean;
  Driver: boolean;
  TrukDriver: boolean;
  Collector: boolean;
  Active: boolean;
  Waiter: boolean;
  EmpToken: string;
  SessionId: number;
  CashTrySerial: number;
  CurrentDevice: number;
  EmpDeviceCode: number;
  SafeAccSerial: number;
  clientCode?: string;
}

interface AuthState {
  userData: UserData | null;
  error: string | null;
  isLoading: boolean;
}

export const useAuth = () => {
  const router = useRouter();
  const [authState, setAuthState] = useState<AuthState>({
    userData: null,
    error: null,
    isLoading: true
  });

  useEffect(() => {
    // Check if user is logged in on initial load by checking cookies
    const checkAuth = async () => {
      try {
        const res = await fetch('/api/auth/check-auth');
        if (res.ok) {
          const userData = await res.json();
          setAuthState({ userData, error: null, isLoading: false });
        } else {
          setAuthState({ userData: null, error: null, isLoading: false });
        }
      } catch (error) {
        setAuthState({
          userData: null,
          error: 'Failed to check authentication',
          isLoading: false
        });
      }
    };

    checkAuth();
  }, []);

  const login = async (loginData: any) => {
    setAuthState({ userData: null, error: null, isLoading: true });

    try {
      const authRepository = new AuthRepositoryImpl();
      const loginUseCase = new LoginUseCase(authRepository);
      const result = await loginUseCase.execute(loginData);

      if (result.status === 'Failed') {
        throw new Error(result.message);
      }

      const decryptedDataStr = decryptFromBase64(result.data);
      const userDataArray: UserData[] = JSON.parse(decryptedDataStr);

      if (!userDataArray.length || userDataArray[0].Result !== 'Success') {
        throw new Error('Login failed: Invalid credentials');
      }

      const userData = {
        ...userDataArray[0],
        clientCode: loginData.clientCode
      };

      // Set HTTP-only cookie via API route
      await fetch('/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData),
      });

      router.push('/dashboard');
      setAuthState({ userData, error: null, isLoading: false });

      return userData;
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Login failed';
      setAuthState({ userData: null, error: errorMessage, isLoading: false });
      throw error;
    }
  };

  const logout = async () => {
    // Clear HTTP-only cookie via API route
    await fetch('/api/auth/logout', {
      method: 'POST',
    });

    setAuthState({ userData: null, error: null, isLoading: false });
    router.push('/');
  };

  return {
    login,
    logout,
    userData: authState.userData,
    error: authState.error,
    isLoading: authState.isLoading
  };
};

 