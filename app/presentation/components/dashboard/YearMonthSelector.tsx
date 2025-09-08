// src/presentation/components/dashboard/YearMonthSelector.tsx
"use client";
import React from "react";
import { motion } from "framer-motion";
import ComponentCard from "../ui/Component-card";
import Label from "../ui/Label";
import Select from "../ui/Select";
import { FiChevronDown, FiCalendar } from "react-icons/fi";
import { AnalyticsCards } from "./AnalyticsCards";
import { ExpensesData, RevenueProfitData } from "@/app/infrastructure/api/analyticsService";

interface YearMonthSelectorProps {
  selectedYear: number;
  selectedMonth: number;
  onYearChange: (year: number) => void;
  onMonthChange: (month: number) => void;
  revenueData:RevenueProfitData[],
   expensesData: ExpensesData[]
   isLoading : boolean,
  className?: string;
}

const YearMonthSelector: React.FC<YearMonthSelectorProps> = ({
  selectedYear,
  selectedMonth,
  onYearChange,
  onMonthChange,
  revenueData,
  expensesData,
  isLoading,
  className = "",
}) => {
  // Generate year options (current year ± 10 years)
const currentYear = new Date().getFullYear();
const years = Array.from({ length: 4 }, (_, i) => currentYear - 3 + i);
  
  // Month options
  const months = [
    { value: 1, label: "January" },
    { value: 2, label: "February" },
    { value: 3, label: "March" },
    { value: 4, label: "April" },
    { value: 5, label: "May" },
    { value: 6, label: "June" },
    { value: 7, label: "July" },
    { value: 8, label: "August" },
    { value: 9, label: "September" },
    { value: 10, label: "October" },
    { value: 11, label: "November" },
    { value: 12, label: "December" },
  ];

  return (
    <motion.div
      initial={{ x: -100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      className={`${className} sm:px-8`}
    >
      <ComponentCard 
        title="Select Period" 
        desc="Choose year and month to view analytics"
        className="shadow-lg hover:shadow-xl transition-shadow duration-300"
      >
        <div className="flex flex-col sm:flex-row gap-6">
          {/* Year Selector */}
          <div className="flex-1">
            <div className="flex items-center mb-2">
              <FiCalendar className="w-5 h-5 text-indigo-500 mr-2" />
              <Label htmlFor="year-select" className="text-gray-700 dark:text-gray-300 font-medium">
                Year
              </Label>
            </div>
            <div className="relative">
              <Select
                id="year-select"
                options={years.map(year => ({ value: year.toString(), label: year.toString() }))}
                placeholder="Select Year"
                value={selectedYear.toString()}
                onChange={(value) => onYearChange(parseInt(value))}
                className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-lg py-3 px-4 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200 appearance-none"
              />
              <span className="absolute text-gray-500 -translate-y-1/2 pointer-events-none right-3 top-1/2 dark:text-gray-400">
                <FiChevronDown className="w-5 h-5" />
              </span>
            </div>
          </div>
          
          {/* Month Selector */}
          <div className="flex-1">
            <div className="flex items-center mb-2">
              <FiCalendar className="w-5 h-5 text-indigo-500 mr-2" />
              <Label htmlFor="month-select" className="text-gray-700 dark:text-gray-300 font-medium">
                Month
              </Label>
            </div>
            <div className="relative">
              <Select
                id="month-select"
                options={months}
                placeholder="Select Month"
                value={selectedMonth.toString()}
                onChange={(value) => onMonthChange(parseInt(value))}
                className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-lg py-3 px-4 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200 appearance-none"
              />
              <span className="absolute text-gray-500 -translate-y-1/2 pointer-events-none right-3 top-1/2 dark:text-gray-400">
                <FiChevronDown className="w-5 h-5" />
              </span>
            </div>
          </div>
        </div>
        
        {/* Selected Period Display */}
        <div className="mt-6 p-4 bg-indigo-50 dark:bg-indigo-900/20 rounded-lg border border-indigo-100 dark:border-indigo-800">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <div className="w-10 h-10 rounded-full bg-indigo-100 dark:bg-indigo-900 flex items-center justify-center">
                <FiCalendar className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
              </div>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-indigo-800 dark:text-indigo-300">
                Selected Period
              </p>
              <p className="text-lg font-semibold text-gray-900 dark:text-white">
                {months[selectedMonth - 1]?.label} {selectedYear}
              </p>
            </div>
          </div>
        </div>
        <AnalyticsCards revenueData={revenueData} expensesData={expensesData} selectedYear={selectedYear} selectedMonth={selectedMonth} loading={isLoading}/>
      </ComponentCard>
    </motion.div>
  );
};

export default YearMonthSelector;