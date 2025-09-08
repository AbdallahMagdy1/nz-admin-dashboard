// src/presentation/components/dashboard/OpenCashTraysTable.tsx
'use client';

import DynamicTable from '../ui/DynamicTable';
import { OpenCashTray } from '../../../infrastructure/api/salesService';

interface OpenCashTraysTableProps {
  data: OpenCashTray[];
  loading?: boolean;
}

export const OpenCashTraysTable = ({ data, loading }: OpenCashTraysTableProps) => {
  const formatDateTime = (dateStr: string, timeStr: string) => {
    try {
      const date = new Date(dateStr);
      const time = new Date(timeStr);

      const formattedDate = date.toLocaleDateString('ar-EG');
      const formattedTime = time.toLocaleTimeString('ar-EG', {
        hour: '2-digit',
        minute: '2-digit'
      });

      return `${formattedDate} - ${formattedTime}`;
    } catch {
      return 'تاريخ غير متاح';
    }
  };

  const columns = [
    {
      key: 'EmpName',
      header: 'اسم الكاشير',
      className: 'text-right font-semibold'
    },
    {
      key: 'ComputerName',
      header: 'اسم الكمبيوتر',
      className: 'text-center'
    },
    {
      key: 'OpenDate',
      header: 'تاريخ الفتح',
      render: (value: string, row: OpenCashTray) => formatDateTime(row.OpenDate, row.OpenTime),
      className: 'text-center'
    },
    {
      key: 'TotalOrder',
      header: 'عدد الطلبات',
      render: (value: number) => value.toLocaleString('ar-EG'),
      className: 'text-center'
    },
    {
      key: 'TotalCash',
      header: 'إجمالي النقدي',
      render: (value: number) => (
        <span className="text-green-600 font-semibold">
          {value.toLocaleString('ar-EG', { minimumFractionDigits: 2 })} ج.م
        </span>
      ),
      className: 'text-left'
    },
    {
      key: 'TotalVisa',
      header: 'إجمالي الفيزا',
      render: (value: number) => (
        <span className="text-blue-600 font-semibold">
          {value.toLocaleString('ar-EG', { minimumFractionDigits: 2 })} ج.م
        </span>
      ),
      className: 'text-left'
    },
    {
      key: 'Serial',
      header: 'رقم الوردية',
      className: 'text-center font-mono'
    }
  ];

  return (
    <div className='px-8'>

      <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
        <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">
          💰 الورديات المفتوحة
        </h2>
        <DynamicTable
          data={data}
          columns={columns}
          isLoading={loading}
          emptyMessage="لا توجد ورديات مفتوحة"
          itemsPerPageOptions={[5, 10, 15]}
          showItemsPerPageSelector={true}
        />
      </div>
    </div>

  );
};