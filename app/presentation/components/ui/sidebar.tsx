// src/presentation/ui/sidebar.tsx
'use client';

import React, { useState, createContext, useContext } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/app/shared/utils/cn';

interface SidebarContextProps {
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
  isHovered: boolean;
  setIsHovered: React.Dispatch<React.SetStateAction<boolean>>;
}

const SidebarContext = createContext<SidebarContextProps | undefined>(undefined);

export const useSidebar = () => {
  const context = useContext(SidebarContext);
  if (!context) {
    throw new Error('useSidebar must be used within a SidebarProvider');
  }
  return context;
};

interface SidebarProps {
  children: React.ReactNode;
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
  isHovered: boolean;
  setIsHovered: React.Dispatch<React.SetStateAction<boolean>>;
}

export const Sidebar = ({ children, open, setOpen, isHovered, setIsHovered }: SidebarProps) => {
  return (
    <SidebarContext.Provider value={{ open, setOpen, isHovered, setIsHovered }}>
      <motion.div
        className={cn(
          'bg-white dark:bg-neutral-800 h-screen flex flex-col border-r border-neutral-200 dark:border-neutral-700 group/sidebar',
          'lg:fixed lg:left-0 lg:top-0 lg:z-10' // Make it fixed on desktop
        )}
        animate={{ width: open || isHovered ? 256 : 80 }}
        transition={{ duration: 0.2, ease: "easeInOut" }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {children}
      </motion.div>
    </SidebarContext.Provider>
  );
};

interface SidebarBodyProps {
  children: React.ReactNode;
  className?: string;
}

export const SidebarBody = ({ children, className }: SidebarBodyProps) => {
  return (
    <div className={cn('flex flex-col flex-1 p-4', className)}>
      {children}
    </div>
  );
};

interface SidebarLinkProps {
  link: {
    label: string;
    href: string;
    icon: React.ReactNode;
  };
}

export const SidebarLink = ({ link }: SidebarLinkProps) => {
  const { open, isHovered } = useSidebar();
  const pathname = usePathname();
  const isActive = pathname === link.href;
  const shouldShowText = open || isHovered;

  return (
    <Link
      href={link.href}
      className={cn(
        'flex items-center p-3 rounded-lg text-sm font-medium transition-colors',
        isActive
          ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300'
          : 'text-neutral-700 hover:bg-blue-50 hover:text-blue-700 dark:text-neutral-200 dark:hover:bg-blue-900/20 dark:hover:text-blue-300'
      )}
    >
      {link.icon}
      <AnimatePresence>
        {shouldShowText && (
          <motion.span
            initial={{ opacity: 0, width: 0 }}
            animate={{ opacity: 1, width: 'auto' }}
            exit={{ opacity: 0, width: 0 }}
            transition={{ duration: 0.15 }}
            className="ml-3 whitespace-nowrap overflow-hidden"
          >
            {link.label}
          </motion.span>
        )}
      </AnimatePresence>
    </Link>
  );
};