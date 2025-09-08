// src/presentation/components/dashboard/AnalyticsChartsClient.tsx
'use client';

import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  ResponsiveContainer, BarChart, Bar, AreaChart, Area, PieChart,
  Pie, Cell, RadialBarChart, RadialBar, ComposedChart
} from 'recharts';
import { motion } from 'framer-motion';
import { formatNumber } from '@/app/shared/utils/format_number';

type MonthlyDatum = {
  month: number;
  monthName: string;
  sales: number;
  expenses: number;
  profit: number;
};

type SummaryItem = {
  name: string;
  value: number;
  color: string;
};

interface Props {
  data: MonthlyDatum[];
  summaryData: SummaryItem[];
  selectedYear: number;
}

// Colors
const COLORS = ['#4F46E5', '#10B981', '#EF4444', '#F59E0B', '#8B5CF6', '#EC4899'];
const SALES_COLOR = '#10B981';
const EXPENSES_COLOR = '#EF4444';
const PROFIT_COLOR = '#3B82F6';

// Motion variants
const containerVariants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.1 },
  },
};
const slideLeftVariants = {
  hidden: { x: -40, opacity: 0 },
  show: { x: 0, opacity: 1, transition: { type: 'spring', stiffness: 90, damping: 16 } },
};

// Tooltip
const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white dark:bg-gray-800 p-4 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg">
        <p className="font-semibold text-gray-900 dark:text-white">{label}</p>
        {payload.map((entry: any, index: number) => (
          <p key={index} className="flex items-center" style={{ color: entry.color }}>
            <span className="w-3 h-3 rounded-full mr-2" style={{ backgroundColor: entry.color }} />
            {entry.name}:{' '}
            <span className="font-semibold ml-1">{entry.value.toLocaleString('ar-EG')} ج.م</span>
          </p>
        ))}
      </div>
    );
  }
  return null;
};

// Legend
const renderLegend = (value: string, entry: any) => {
  const { color } = entry;
  return (
    <span style={{ color }} className="flex items-center text-sm">
      <span className="w-3 h-3 rounded-full mr-2" style={{ backgroundColor: color }} />
      {value}
    </span>
  );
};

export default function AnalyticsChartsClient({ data, summaryData, selectedYear }: Props) {
  // Derived pie/radial sets with consistent coloring lengths
  const salesForRadial = data
    .filter((m) => m.sales > 0)
    .map((m) => ({ name: m.monthName, sales: m.sales, fill: COLORS[m.month % COLORS.length] }));

  const expensesForPie = data
    .filter((m) => m.expenses > 0)
    .map((m) => ({ name: m.monthName, value: m.expenses }));

  return (
    <div className="space-y-8 mt-8 sm:px-8">
      <div className="flex justify-center items-center">
        <p className="text-white-100 font-bold text-[24px]">
          {`Sales , expensis and profits in ${selectedYear}`} <span className="text-[23px]">👌</span>
        </p>
      </div>

      {/* Summary Cards */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 md:grid-cols-3 gap-6"
      >
        {summaryData.map((item, index) => (
          <motion.div
            variants={slideLeftVariants}
            key={index}
            className="bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900 p-6 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-300">{item.name}</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">
                  {item.value.toLocaleString('ar-EG')} ج.م
                </p>
              </div>
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center"
                style={{ backgroundColor: `${item.color}20` }}
              >
                <div className="w-6 h-6 rounded-full" style={{ backgroundColor: item.color }} />
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Main Charts Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="grid grid-cols-1 lg:grid-cols-2 gap-8"
      >
        {/* Sales & Expenses Combo */}
        <motion.div
          variants={slideLeftVariants}
          className="bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 p-6 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700"
        >
          <h3 className="text-xl font-semibold mb-6 text-gray-900 dark:text-white flex items-center">
            <div className="w-3 h-3 rounded-full mr-2" style={{ backgroundColor: SALES_COLOR }} />
            المبيعات والمصروفات ({selectedYear})
          </h3>
          <ResponsiveContainer width="100%" height={350}>
            <ComposedChart data={data} margin={{ top: 10, right: 30, left: 20, bottom: 20 }}>
              <defs>
                <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={SALES_COLOR} stopOpacity={0.8} />
                  <stop offset="95%" stopColor={SALES_COLOR} stopOpacity={0.2} />
                </linearGradient>
                <linearGradient id="colorExpenses" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={EXPENSES_COLOR} stopOpacity={0.8} />
                  <stop offset="95%" stopColor={EXPENSES_COLOR} stopOpacity={0.2} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" strokeOpacity={0.1} />
              <XAxis
                dataKey="monthName"
                tick={{ fill: '#6B7280', fontSize: 12 }}
                angle={-45}
                textAnchor="end"
                height={60}
              />
              <YAxis tick={{ fill: '#6B7280', fontSize: 12 }} tickFormatter={formatNumber} />
              <Tooltip content={<CustomTooltip />} />
              <Legend formatter={renderLegend} />
              <Bar dataKey="sales" name="المبيعات" fill="url(#colorSales)" radius={[4, 4, 0, 0]} />
              <Bar
                dataKey="expenses"
                name="المصروفات"
                fill="url(#colorExpenses)"
                radius={[4, 4, 0, 0]}
              />
              <Line
                type="monotone"
                dataKey="profit"
                name="صافي الربح"
                stroke={PROFIT_COLOR}
                strokeWidth={3}
                dot={{ fill: PROFIT_COLOR, strokeWidth: 2, r: 4 }}
                activeDot={{ r: 6, fill: PROFIT_COLOR }}
              />
            </ComposedChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Profit Trend */}
        <motion.div
          variants={slideLeftVariants}
          className="bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 p-6 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700"
        >
          <h3 className="text-xl font-semibold mb-6 text-gray-900 dark:text-white flex items-center">
            <div className="w-3 h-3 rounded-full mr-2" style={{ backgroundColor: PROFIT_COLOR }} />
            اتجاه الأرباح ({selectedYear})
          </h3>
          <ResponsiveContainer width="100%" height={350}>
            <AreaChart data={data} margin={{ top: 10, right: 30, left: 20, bottom: 20 }}>
              <defs>
                <linearGradient id="colorProfit" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={PROFIT_COLOR} stopOpacity={0.8} />
                  <stop offset="95%" stopColor={PROFIT_COLOR} stopOpacity={0.2} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" strokeOpacity={0.1} />
              <XAxis
                dataKey="monthName"
                tick={{ fill: '#6B7280', fontSize: 12 }}
                angle={-45}
                textAnchor="end"
                height={60}
              />
              <YAxis tick={{ fill: '#6B7280', fontSize: 12 }} tickFormatter={formatNumber} />
              <Tooltip content={<CustomTooltip />} />
              <Legend formatter={renderLegend} />
              <Area
                type="monotone"
                dataKey="profit"
                name="صافي الربح"
                stroke={PROFIT_COLOR}
                strokeWidth={3}
                fill="url(#colorProfit)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>
      </motion.div>

      {/* Performance Indicators */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="grid grid-cols-1 lg:grid-cols-2 gap-8"
      >
        {/* Monthly Performance (Radial) */}
        <motion.div
          variants={slideLeftVariants}
          className="bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 p-6 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700"
        >
          <h3 className="text-xl font-semibold mb-6 text-gray-900 dark:text-white">
            أداء الأشهر ({selectedYear})
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <RadialBarChart
              innerRadius="20%"
              outerRadius="100%"
              data={salesForRadial}
              startAngle={180}
              endAngle={0}
            >
              <RadialBar minAngle={15} background dataKey="sales" />
              <Legend
                formatter={(value, entry) => (
                  <span style={{ color: entry.color }} className="text-sm">
                    {value}: {entry.payload.sales.toLocaleString('ar-EG')} ج.م
                  </span>
                )}
              />
              <Tooltip formatter={(value: number) => [`${value.toLocaleString('ar-EG')} ج.م`, 'المبيعات']} />
            </RadialBarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Expense Distribution (Pie) */}
        <motion.div
          variants={slideLeftVariants}
          className="bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 p-6 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700"
        >
          <h3 className="text-xl font-semibold mb-6 text-gray-900 dark:text-white">
            توزيع المصروفات ({selectedYear})
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={expensesForPie}
                cx="50%"
                cy="50%"
                outerRadius={80}
                dataKey="value"
                label={({ name, percent }) => `${name} (${(percent * 100).toFixed(0)}%)`}
              >
                {expensesForPie.map((_, idx) => (
                  <Cell key={`cell-${idx}`} fill={COLORS[idx % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(value: number) => [`${value.toLocaleString('ar-EG')} ج.م`, 'المصروفات']} />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </motion.div>
      </motion.div>
    </div>
  );
}
