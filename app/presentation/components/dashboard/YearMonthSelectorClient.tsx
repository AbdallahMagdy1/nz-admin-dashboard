// src/presentation/components/dashboard/YearMonthSelectorClient.tsx
'use client';

import { useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';

type MonthOption = { value: number; label: string };

interface Props {
  years: number[];
  months: MonthOption[];
  defaultYear: number;
  defaultMonth: number;
}

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const slideLeft = {
  hidden: { x: -40, opacity: 0 },
  show: { x: 0, opacity: 1, transition: { type: 'spring', stiffness: 90, damping: 16 } },
};

// simple inline icons (no external libs)
const ChevronLeft = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" {...props}>
    <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M15 18l-6-6 6-6" />
  </svg>
);
const ChevronRight = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" {...props}>
    <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M9 6l6 6-6 6" />
  </svg>
);
const CalendarIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" {...props}>
    <rect x="3" y="4" width="18" height="18" rx="2" />
    <path d="M16 2v4M8 2v4M3 10h18" />
  </svg>
);

export default function YearMonthSelectorClient({
  years,
  months,
  defaultYear,
  defaultMonth,
}: Props) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const selectedYear = Number(searchParams.get('year')) || defaultYear;
  const selectedMonth = Number(searchParams.get('month')) || defaultMonth;

  // ensure URL has sane defaults on first mount
  useEffect(() => {
    if (!searchParams.get('year') || !searchParams.get('month')) {
      updateUrl(selectedYear, selectedMonth, true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function updateUrl(year: number, month: number, replace = false) {
    const params = new URLSearchParams(searchParams.toString());
    params.set('year', String(year));
    params.set('month', String(month));
    const href = `?${params.toString()}`;
    replace ? router.replace(href, { scroll: false }) : router.push(href, { scroll: false });
  }

  function goPrevMonth() {
    const d = new Date(selectedYear, selectedMonth - 2, 1); // 0-based month
    updateUrl(d.getFullYear(), d.getMonth() + 1);
  }

  function goNextMonth() {
    const d = new Date(selectedYear, selectedMonth, 1);
    updateUrl(d.getFullYear(), d.getMonth() + 1);
  }

  function resetToday() {
    const now = new Date();
    updateUrl(now.getFullYear(), now.getMonth() + 1);
  }

  return (
    <motion.div
      dir="rtl"
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="
        sm:px-12 mb-6
        rounded-2xl border border-gray-200 dark:border-gray-800
        bg-gradient-to-br from-white to-gray-50 dark:from-gray-900 dark:to-gray-800
        shadow-md
      "
    >
      {/* Header */}
      <motion.div
        variants={slideLeft}
        className="flex items-center justify-between px-4 pt-4 pb-3"
      >
        <div className="flex items-center gap-2 text-gray-800 dark:text-gray-100">
          <CalendarIcon className="h-5 w-5" />
          <h3 className="text-base font-semibold">تحديد السنة والشهر</h3>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={goNextMonth}
            aria-label="الشهر التالي"
            className="rounded-xl p-2 hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-200 transition"
          >
            {/* RTL: next visually is chevron-left */}
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={goPrevMonth}
            aria-label="الشهر السابق"
            className="rounded-xl p-2 hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-200 transition"
          >
            {/* RTL: prev visually is chevron-right */}
            <ChevronRight className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={resetToday}
            className="rounded-xl px-3 py-2 bg-blue-600 text-white hover:bg-blue-700 transition"
          >
            اليوم
          </button>
        </div>
      </motion.div>

      {/* Controls */}
      <motion.div
        variants={containerVariants}
        className="grid grid-cols-1 sm:grid-cols-2 gap-4 px-4 pb-4"
      >
        {/* Year */}
        <motion.div variants={slideLeft} className="flex flex-col gap-2">
          <label
            htmlFor="year-select"
            className="text-sm font-medium text-gray-700 dark:text-gray-300"
          >
            السنة
          </label>
          <div className="relative">
            <select
              id="year-select"
              value={selectedYear}
              onChange={(e) => updateUrl(Number(e.target.value), selectedMonth)}
              className="
                w-full appearance-none rounded-xl
                border border-gray-300 dark:border-gray-700
                bg-white/80 dark:bg-gray-800/70
                px-3 py-2 pr-8
                text-gray-800 dark:text-gray-100
                focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500
              "
              aria-label="اختر السنة"
            >
              {years.map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>
            <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-gray-500">
              <ChevronLeft className="h-4 w-4" />
            </span>
          </div>
        </motion.div>

        {/* Month */}
        <motion.div variants={slideLeft} className="flex flex-col gap-2">
          <label
            htmlFor="month-select"
            className="text-sm font-medium text-gray-700 dark:text-gray-300"
          >
            الشهر
          </label>
          <div className="relative">
            <select
              id="month-select"
              value={selectedMonth}
              onChange={(e) => updateUrl(selectedYear, Number(e.target.value))}
              className="
                w-full appearance-none rounded-xl
                border border-gray-300 dark:border-gray-700
                bg-white/80 dark:bg-gray-800/70
                px-3 py-2 pr-8
                text-gray-800 dark:text-gray-100
                focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500
              "
              aria-label="اختر الشهر"
            >
              {months.map((m) => (
                <option key={m.value} value={m.value}>
                  {m.label}
                </option>
              ))}
            </select>
            <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-gray-500">
              <ChevronLeft className="h-4 w-4" />
            </span>
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
