'use client';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';

interface RocketLoadingSpinnerProps {
  size?: 'small' | 'medium' | 'large';
  text?: string;
  className?: string;
}

const sizeClasses: Record<Required<RocketLoadingSpinnerProps>['size'], string> = {
  small: 'w-16 h-16',
  medium: 'w-24 h-24',
  large: 'w-32 h-32',
};

const textSizes: Record<Required<RocketLoadingSpinnerProps>['size'], string> = {
  small: 'text-sm',
  medium: 'text-base',
  large: 'text-lg',
};

export default function RocketLoadingSpinner({
  size = 'medium',
  text = 'Loading...',
  className = '',
}: RocketLoadingSpinnerProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setIsVisible(true), 10);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className={`flex flex-col items-center justify-center h-[100vh] ${className}`}>
      <div className={`relative ${sizeClasses[size]}`}>
        {/* Rocket Container with bounce */}
        <motion.div
          className="relative w-full h-full"
          initial={{ opacity: 0 }}
          animate={
            isVisible
              ? {
                  opacity: 1,
                  y: [0, -6, 0],
                  rotate: [0, 2, 0],
                }
              : { opacity: 0 }
          }
          transition={
            isVisible
              ? {
                  duration: 2,
                  ease: 'easeInOut',
                  repeat: Infinity,
                }
              : { duration: 0.5 }
          }
        >
          {/* Rocket Body */}
          <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-blue-500 to-purple-600 rounded-full shadow-lg rotate-45">
            {/* Replace with your logo if desired */}
            <div className="-rotate-45 flex items-center justify-center">
              <div className="w-1/2 h-1/2 rounded flex items-center justify-center shadow-inner">
              <Image src={'/nozom_logo.png'} alt={"logo"} color='white' width={195} height={195} objectFit="contain" />
              </div>
            </div>
          </div>
        
          {/* Glow Effect */}
          <motion.div
            className="absolute inset-0 bg-blue-400 rounded-full blur-xl opacity-30"
            animate={{ opacity: [0.2, 0.35, 0.2] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          />
        </motion.div>

        {/* Orbiting Dots */}
        {[
          { start: 0, duration: 3 },
          { start: 120, duration: 3 },
          { start: 240, duration: 3 },
        ].map((cfg, idx) => (
          <motion.div
            key={idx}
            className="absolute inset-0"
            style={{ transformOrigin: '50% 50%' }}
            initial={{ rotate: cfg.start }}
            animate={{ rotate: cfg.start + 360 }}
            transition={{ duration: cfg.duration, ease: 'linear', repeat: Infinity }}
          >
            <div className="absolute top-1/2 left-1/2 -translate-y-1/2 translate-x-5 w-2 h-2 bg-white rounded-full opacity-70" />
          </motion.div>
        ))}
      </div>

      {/* Loading Text */}
      {text && (
        <p className={`mt-4 font-medium text-gray-700 dark:text-gray-300 ${textSizes[size]}`}>
          {text}
        </p>
      )}
    </div>
  );
}
