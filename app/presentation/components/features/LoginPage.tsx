// src/presentation/components/features/LoginPage.tsx
'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../../hooks/useAuth';

interface LoginPageProps {
  clientCode: string;
  onBack: () => void;
  onLogin: (loginData: {
    clientCode: string;
    userName: string;
    password: string;
    empBarCode: string;
    empPinCode: number;
    deviceID: number;
  }) => void;
  error: string | null;
  isLoading: boolean;
}

const LoginPage = ({ clientCode, onBack, onLogin, error, isLoading }: LoginPageProps) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim() || !password.trim()) return;
    
    // Determine if the username is a barcode or regular username
    const isBarcode = /^\d+$/.test(username);
    
    const loginData = {
      clientCode,
      userName: isBarcode ? "" : username,
      password: isBarcode ? "" : password,
      empBarCode: isBarcode ? username : "",
      empPinCode: isBarcode ? parseInt(password) || 0 : 0,
      deviceID: 0
    };
    
    await onLogin(loginData);
     
  };

  return (
    <div className="bg-white dark:bg-dark-surface rounded-2xl shadow-xl p-8">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <button
          onClick={onBack}
          className="flex items-center text-blue-600 dark:text-blue-400 mb-6 hover:text-blue-800 dark:hover:text-blue-200 transition-colors"
        >
          <span>←</span>
          <span className="ml-2">Change credential</span>
        </button>

        <div className="text-center mb-6">
          <motion.div
            initial={{ scale: 0.5 }}
            animate={{ scale: 1 }}
            className="text-4xl mb-4"
          >
            👋
          </motion.div>
          <h1 className="text-2xl font-bold text-gray-800 dark:text-dark-text">Welcome Back!</h1>
          <p className="text-gray-600 dark:text-dark-muted mt-1">Sign in to your account</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label htmlFor="username" className="block text-sm font-medium text-gray-700 dark:text-dark-text mb-2">
              Username or Barcode
            </label>
            <input
              id="username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 dark:border-dark-border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-surface dark:bg-dark-surface text-text dark:text-dark-text"
              placeholder="Enter username or barcode"
              autoFocus
            />
          </div>

          <div className="mb-6">
            <label htmlFor="password" className="block text-sm font-medium text-gray-700 dark:text-dark-text mb-2">
              Password or PIN
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 dark:border-dark-border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-surface dark:bg-dark-surface text-text dark:text-dark-text"
              placeholder="Enter your password"
            />
          </div>

          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-4 p-3 bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-300 rounded-lg"
            >
              {error}
            </motion.div>
          )}

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            disabled={isLoading || !username.trim() || !password.trim()}
            className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white py-3 px-4 rounded-lg font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
          >
            {isLoading ? (
              <>
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                  className="w-5 h-5 border-2 border-white border-t-transparent rounded-full mr-2"
                />
                Signing in...
              </>
            ) : (
              'Sign In'
            )}
          </motion.button>
        </form>
      </motion.div>
    </div>
  );
};

export default LoginPage;