// src/app/page.tsx
'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import CredentialPage from './presentation/components/features/CredentialPage';
import LoginPage from './presentation/components/features/LoginPage';
import { useAuth } from './presentation/hooks/useAuth';
import LoadingSpinner from './presentation/components/ui/Loading-spinner-v1';
import { useEffect } from 'react';

type AppState = 'credential' | 'login' | 'dashboard';

export default function Home() {
  const [appState, setAppState] = useState<AppState>('credential');
  const [clientCode, setClientCode] = useState('');
  const { login, userData, error, isLoading, logout } = useAuth();

  useEffect(() => {
    const cachedClientCode = localStorage.getItem('cachedClientCode');
    if (cachedClientCode) {
      setClientCode(cachedClientCode);
      setAppState('login');
    }
  }, []);

  const handleCredentialSubmit = (credential: string) => {
    localStorage.setItem('cachedClientCode', credential); // Cache credential
    setClientCode(credential);
    setAppState('login');
  };

  const handleBackToCredential = () => {
    setAppState('credential');
    setClientCode('');
  };

  const handleLogin = async (loginData: {
    clientCode: string;
    userName: string;
    password: string;
    empBarCode: string;
    empPinCode: number;
    deviceID: number;
  }) => {
    try {
      await login(loginData);
      setAppState('dashboard');
    } catch (err) {
      // Error is handled by the useAuth hook
      console.error('Login failed:', err);
    }
  };

  const handleLogout = () => {
    logout();
    localStorage.removeItem('cachedClientCode'); // Clear cached credential on logout
    setAppState('credential');
    setClientCode('');
  };

  return (
    <div className="min-h-screen bg-light-background dark:bg-dark-background">
      {isLoading && (
        <LoadingSpinner
          size="large"
          text="Logging in..."
          overlay={true}
        />
      )}

      {appState === 'credential' && !isLoading && (
        <div className="flex items-center justify-center p-4 min-h-screen">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="w-full max-w-md"
          >
            <CredentialPage onSubmit={handleCredentialSubmit} />
          </motion.div>
        </div>
      )}

      {appState === 'login' && !isLoading && (
        <div className="flex items-center justify-center p-4 min-h-screen">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="w-full max-w-md"
          >
            <LoginPage
              clientCode={clientCode}
              onBack={handleBackToCredential}
              onLogin={handleLogin}
              error={error}
              isLoading={isLoading}
            />
          </motion.div>
        </div>
      )}

      {appState === 'dashboard' && (
        <LoadingSpinner
          size="large"
          text="Navigating to Dashboard..."
          overlay={true}
        />
      )}
    </div>
  );
}