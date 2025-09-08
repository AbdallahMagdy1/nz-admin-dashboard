// src/presentation/components/features/CredentialPage.tsx
'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

interface CredentialPageProps {
  onSubmit: (credential: string) => void;
}

const CredentialPage = ({ onSubmit }: CredentialPageProps) => {
  const [credential, setCredential] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (credential.trim()) {
      onSubmit(credential.trim());
    }
  };

  return (
    <div className="bg-white dark:bg-dark-surface rounded-2xl shadow-xl p-8">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="text-center"
      >
        <div className="mb-6">
          <motion.div
            animate={{
              rotate: [0, 10, -10, 0],
              scale: [1, 1.1, 1]
            }}
            transition={{ repeat: Infinity, duration: 3, repeatDelay: 2 }}
            className="text-5xl mb-4"
          >
            🔐
          </motion.div>
          <h1 className="text-2xl font-bold text-gray-800 dark:text-dark-text mb-2">
            Welcome to Our System
          </h1>
          <p className="text-gray-600 dark:text-dark-muted">
            Please enter your credential to continue
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="mb-6">
            <label htmlFor="credential" className="block text-sm font-medium text-gray-700 dark:text-dark-text mb-2">
              What's your credential?
            </label>
            <input
              id="credential"
              type="text"
              value={credential}
              onChange={(e) => setCredential(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 dark:border-dark-border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-surface dark:bg-dark-surface text-text dark:text-dark-text"
              placeholder="Enter your credential..."
              autoFocus
            />
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            disabled={!credential.trim()}
            className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white py-3 px-4 rounded-lg font-medium disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Continue
            <motion.span
              animate={{ x: [0, 5, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="ml-2"
            >
              →
            </motion.span>
          </motion.button>
        </form>
      </motion.div>
    </div>
  );
};

export default CredentialPage;