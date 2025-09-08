// src/presentation/components/ErrorContainer.tsx
import React from 'react';
import { motion } from 'framer-motion';
import { AlertCircle, RefreshCw } from 'lucide-react';

interface ErrorContainerProps {
  error: string;
  onRetry?: () => void;
  className?: string;
}

const ErrorContainer: React.FC<ErrorContainerProps> = ({ 
  error, 
  onRetry,
  className = "" 
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`flex flex-col items-center justify-center p-8 ${className}`}
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.2, type: "spring", stiffness: 300 }}
        className="max-w-md w-full bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden border border-red-100 dark:border-red-900/50"
      >
        <div className="p-6">
          <div className="flex items-center justify-center w-16 h-16 mx-auto bg-red-100 dark:bg-red-900/20 rounded-full">
            <AlertCircle className="w-8 h-8 text-red-600 dark:text-red-500" />
          </div>
          
          <h3 className="mt-4 text-xl font-bold text-center text-gray-900 dark:text-white">
            Something went wrong
          </h3>
          
          <p className="mt-2 text-center text-gray-600 dark:text-gray-300">
            {error}
          </p>
          
          {onRetry && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="mt-6"
            >
              <button
                onClick={onRetry}
                className="flex items-center justify-center w-full px-4 py-3 text-base font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors duration-200"
              >
                <RefreshCw className="w-5 h-5 mr-2" />
                Try Again
              </button>
            </motion.div>
          )}
        </div>
        
        <div className="px-6 py-4 bg-gray-50 dark:bg-gray-700/50 border-t border-gray-100 dark:border-gray-700">
          <p className="text-xs text-center text-gray-500 dark:text-gray-400">
            If this problem persists, please contact support.
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default ErrorContainer;