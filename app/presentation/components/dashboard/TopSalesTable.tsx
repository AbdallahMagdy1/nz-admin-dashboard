// src/presentation/components/dashboard/TopSalesTable.tsx
'use client';

import DynamicTable from '../ui/DynamicTable';
import { TopSalesItem } from '../../../infrastructure/api/salesService';

interface TopSalesTableProps {
    data: TopSalesItem[];
    loading?: boolean;
}

export const TopSalesTable = ({ data, loading }: TopSalesTableProps) => {
    const columns = [
        {
            key: 'ItemName',
            header: 'اسم الصنف',
            className: 'text-right font-semibold'
        },
        {
            key: 'TotalQnt',
            header: 'الكمية',
            render: (value: number) => value.toLocaleString('ar-EG'),
            className: 'text-center'
        },
        {
            key: 'TotalAmount',
            header: 'إجمالي المبيعات',
            render: (value: number) => (
                <span className="text-green-600 font-semibold">
                    {value.toLocaleString('ar-EG', { minimumFractionDigits: 2 })} ج.م
                </span>
            ),
            className: 'text-left'
        },
        {
            key: 'Profit',
            header: 'الربح',
            render: (value: number) => (
                <span className="text-blue-600 font-semibold">
                    {value.toLocaleString('ar-EG', { minimumFractionDigits: 2 })} ج.م
                </span>
            ),
            className: 'text-left'
        },
        {
            key: 'Discount',
            header: 'الخصم',
            render: (value: number) => (
                <span className="text-red-600">
                    {value.toLocaleString('ar-EG', { minimumFractionDigits: 2 })} ج.م
                </span>
            ),
            className: 'text-left'
        }
    ];

    return (
        <div className='px-8'>
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-12">
                <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">
                    🏆 أفضل الأصناف مبيعاً
                </h2>
                <DynamicTable
                    data={data}
                    columns={columns}
                    isLoading={loading}
                    emptyMessage="لا توجد بيانات متاحة"
                    itemsPerPageOptions={[5, 10, 15]}
                    showItemsPerPageSelector={true}
                />
            </div>
        </div>

    );
};