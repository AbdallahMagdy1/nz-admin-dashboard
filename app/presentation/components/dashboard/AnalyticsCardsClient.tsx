// src/presentation/components/dashboard/AnalyticsCardsClient.tsx
'use client';

import { WobbleCard } from '../ui/wobble-card';
import { motion } from 'framer-motion';
import { formatNumber } from '@/app/shared/utils/format_number';

type CardConfig = {
  title: string;
  value: number;
  containerBgClass: string; // e.g., 'bg-green-800'
  valueClass?: string;       // optional value color class
};

interface Props {
  cards: CardConfig[];
  selectedYear: number;
  selectedMonth: number;
  loading: boolean;
}

// motion variants
const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const slideLeftVariants = {
  hidden: { x: -40, opacity: 0 },
  show: { x: 0, opacity: 1, transition: { type: 'spring', stiffness: 90, damping: 16 } },
};

export default function AnalyticsCardsClient({
  cards,
  selectedYear,
  selectedMonth,
  loading,
}: Props) {
  if (loading) {
    return (
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 max-w-7xl mx-auto w-full">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="bg-gray-200 dark:bg-gray-700 rounded-3xl p-6 h-40 animate-pulse"
          />
        ))}
      </div>
    );
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.25 }}
      className="grid grid-cols-1 lg:grid-cols-3 gap-4 max-w-7xl mx-auto w-full"
    >
      {cards.map((card, idx) => {
          return (
              <motion.div key={idx} variants={slideLeftVariants}>
                  <WobbleCard containerClassName={`col-span-1 ${card.containerBgClass} min-h-[200px]`}>
                      <div className="max-w-xs">
                          <h2 className="text-left text-balance text-base md:text-xl lg:text-2xl font-semibold tracking-[-0.015em] text-white">
                              {card.title}
                          </h2>
                          <p
                              className={`mt-2 text-left text-2xl md:text-3xl font-bold ${card.valueClass ? card.valueClass : 'text-white'}`}
                          >
                              {formatNumber(card.value)} ج.م
                          </p>
                          <p className="mt-1 text-left text-sm text-neutral-200">
                              {selectedYear} - الشهر {selectedMonth}
                          </p>
                      </div>
                  </WobbleCard>
              </motion.div>
          );
      })}
    </motion.div>
  );
}
