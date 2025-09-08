// src/presentation/components/ui/DynamicTable.tsx
import React, { useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
} from './Table'
import Select from "./Select";
import { FiArrowLeft, FiArrowRight, FiChevronsLeft, FiChevronsRight } from "react-icons/fi";

interface ColumnDefinition {
  key: string;
  header: string;
  render?: (value: any, row: any) => React.ReactNode;
  className?: string;
  align?: "left" | "right" | "center"; // Column alignment
}

interface DynamicTableProps {
  data: any[];
  columns: ColumnDefinition[];
  isLoading?: boolean;
  emptyMessage?: string;
  itemsPerPageOptions?: number[];
  showItemsPerPageSelector?: boolean;
  dir?: "rtl" | "ltr"; // Table direction
}

export default function DynamicTable({
  data,
  columns = [],
  isLoading = false,
  emptyMessage = "No data available",
  itemsPerPageOptions = [5, 10, 25, 50],
  showItemsPerPageSelector = true,
  dir = "rtl" // Default to RTL
}: DynamicTableProps) {
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(itemsPerPageOptions[0]);

  if (!columns || columns.length === 0) {
    return (
      <div className="p-6 text-center bg-red-50 dark:bg-red-900/20 rounded-xl border border-red-200 dark:border-red-800">
        <p className="text-red-600 dark:text-red-400 font-medium">No columns defined for the table</p>
      </div>
    );
  }

  const totalItems = data?.length || 0;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = Math.min(startIndex + itemsPerPage, totalItems);
  const currentItems = data?.slice(startIndex, endIndex) || [];

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  const handleItemsPerPageChange = (value: string) => {
    const newItemsPerPage = parseInt(value, 10);
    setItemsPerPage(newItemsPerPage);
    setCurrentPage(1);
  };

  // Enhanced pagination with ellipsis
  const getPageNumbers = () => {
    const pages = [];
    const maxVisiblePages = 5;
    
    if (totalPages <= maxVisiblePages) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      // Always show first page
      pages.push(1);
      
      // Calculate visible pages around current page
      let startPage = Math.max(2, currentPage - 1);
      let endPage = Math.min(totalPages - 1, currentPage + 1);
      
      // Add ellipsis if needed
      if (startPage > 2) {
        pages.push('...');
      }
      
      // Add visible pages
      for (let i = startPage; i <= endPage; i++) {
        pages.push(i);
      }
      
      // Add ellipsis if needed
      if (endPage < totalPages - 1) {
        pages.push('...');
      }
      
      // Always show last page
      pages.push(totalPages);
    }
    
    return pages;
  };

  if (isLoading) {
    return (
      <div className="overflow-hidden rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 shadow-sm">
        <div className="max-w-full overflow-x-auto">
          <div className="min-w-full">
            <Table dir={dir}>
              <TableHeader>
                <TableRow>
                  {columns.map((column, index) => (
                    <TableCell
                      key={index}
                      isHeader
                      className="px-6 py-4"
                      align={column.align}
                    >
                      {column.header}
                    </TableCell>
                  ))}
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell 
                    colSpan={columns.length} 
                    className="px-6 py-12 text-center"
                    align="center"
                  >
                    <div className="flex flex-col items-center justify-center">
                      <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-blue-500"></div>
                      <p className="mt-4 text-gray-500 dark:text-gray-400 font-medium">Loading data...</p>
                    </div>
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </div>
        </div>
      </div>
    );
  }

  if (!data || data.length === 0) {
    return (
      <div className="overflow-hidden rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 shadow-sm">
        <div className="max-w-full overflow-x-auto">
          <div className="min-w-full">
            <Table dir={dir}>
              <TableHeader>
                <TableRow>
                  {columns.map((column, index) => (
                    <TableCell
                      key={index}
                      isHeader
                      className="px-6 py-4"
                      align={column.align}
                    >
                      {column.header}
                    </TableCell>
                  ))}
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell 
                    colSpan={columns.length} 
                    className="px-6 py-12 text-center"
                    align="center"
                  >
                    <div className="flex flex-col items-center justify-center">
                      <div className="bg-gray-100 dark:bg-gray-700 p-4 rounded-full">
                        <svg className="h-12 w-12 text-gray-400 dark:text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>
                      <p className="mt-4 text-gray-500 dark:text-gray-400 font-medium">{emptyMessage}</p>
                    </div>
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Table info and items per page selector */}
      {showItemsPerPageSelector && (
        <div className={`flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 ${dir === "rtl" ? "sm:flex-row-reverse" : ""}`}>
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-600 dark:text-gray-300">Show</span>
            <Select
              value={itemsPerPage.toString()}
              onChange={handleItemsPerPageChange}
              options={itemsPerPageOptions.map(option => ({
                value: option.toString(),
                label: option.toString()
              }))}
              className="w-20 border-gray-300 dark:border-gray-600 dark:bg-gray-800"
            />
            <span className="text-sm text-gray-600 dark:text-gray-300">entries</span>
          </div>
          <div className="text-sm text-gray-600 dark:text-gray-300">
            Showing <span className="font-medium">{startIndex + 1}</span> to <span className="font-medium">{endIndex}</span> of{' '}
            <span className="font-medium">{totalItems}</span> entries
          </div>
        </div>
      )}

      {/* Table */}
      <div className="overflow-hidden rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 shadow-sm">
        <div className="max-w-full overflow-x-auto">
          <div className="min-w-full">
            <Table dir={dir}>
              <TableHeader>
                <TableRow>
                  {columns.map((column, index) => (
                    <TableCell
                      key={index}
                      isHeader
                      className={column.className}
                      align={column.align}
                    >
                      {column.header}
                    </TableCell>
                  ))}
                </TableRow>
              </TableHeader>
              <TableBody>
                {currentItems.map((item, rowIndex) => (
                  <TableRow key={rowIndex}>
                    {columns.map((column, colIndex) => (
                      <TableCell 
                        key={colIndex} 
                        className={column.className}
                        align={column.align}
                      >
                        {column.render 
                          ? column.render(item[column.key], item) 
                          : item[column.key] ?? '-'
                        }
                      </TableCell>
                    ))}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
      </div>

      {/* Centered Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center">
          <div className="flex flex-col items-center gap-4">
            <div className="text-sm text-gray-600 dark:text-gray-300">
              Page <span className="font-medium">{currentPage}</span> of <span className="font-medium">{totalPages}</span>
            </div>
            
            <div className={`flex items-center space-x-1 ${dir === "rtl" ? "space-x-reverse" : ""}`}>
              {/* First page button */}
              <button
                onClick={() => handlePageChange(1)}
                disabled={currentPage === 1}
                className={`p-2 rounded-lg ${currentPage === 1 
                  ? 'text-gray-400 dark:text-gray-600 cursor-not-allowed' 
                  : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'}`}
                aria-label="First page"
              >
                {dir === "rtl" ? <FiChevronsRight className="w-4 h-4" /> : <FiChevronsLeft className="w-4 h-4" />}
              </button>
              
              {/* Previous page button */}
              <button
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className={`p-2 rounded-lg ${currentPage === 1 
                  ? 'text-gray-400 dark:text-gray-600 cursor-not-allowed' 
                  : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'}`}
                aria-label="Previous page"
              >
                {dir === "rtl" ? <FiArrowRight className="w-4 h-4" /> : <FiArrowLeft className="w-4 h-4" />}
              </button>
              
              {/* Page numbers */}
              <div className={`flex ${dir === "rtl" ? "space-x-reverse" : "space-x-1"}`}>
                {getPageNumbers().map((page, index) => (
                  <button
                    key={index}
                    onClick={() => typeof page === 'number' ? handlePageChange(page) : null}
                    disabled={page === '...'}
                    className={`w-10 h-10 rounded-lg flex items-center justify-center text-sm font-medium transition-colors ${
                      page === currentPage 
                        ? 'bg-blue-600 text-white shadow-sm' 
                        : page === '...' 
                          ? 'text-gray-500 dark:text-gray-400 cursor-default' 
                          : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                    }`}
                  >
                    {page}
                  </button>
                ))}
              </div>
              
              {/* Next page button */}
              <button
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className={`p-2 rounded-lg ${currentPage === totalPages 
                  ? 'text-gray-400 dark:text-gray-600 cursor-not-allowed' 
                  : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'}`}
                aria-label="Next page"
              >
                {dir === "rtl" ? <FiArrowLeft className="w-4 h-4" /> : <FiArrowRight className="w-4 h-4" />}
              </button>
              
              {/* Last page button */}
              <button
                onClick={() => handlePageChange(totalPages)}
                disabled={currentPage === totalPages}
                className={`p-2 rounded-lg ${currentPage === totalPages 
                  ? 'text-gray-400 dark:text-gray-600 cursor-not-allowed' 
                  : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'}`}
                aria-label="Last page"
              >
                {dir === "rtl" ? <FiChevronsLeft className="w-4 h-4" /> : <FiChevronsRight className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}