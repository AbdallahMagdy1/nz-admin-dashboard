// src/presentation/components/ui/Table.tsx
import React, { ReactNode } from "react";

// Props for Table
interface TableProps {
  children: ReactNode; // Table content (thead, tbody, etc.)
  className?: string; // Optional className for styling
  dir?: "rtl" | "ltr"; // Direction support
}

// Props for TableHeader
interface TableHeaderProps {
  children: ReactNode; // Header row(s)
  className?: string; // Optional className for styling
}

// Props for TableBody
interface TableBodyProps {
  children: ReactNode; // Body row(s)
  className?: string; // Optional className for styling
}

// Props for TableRow
interface TableRowProps {
  children: ReactNode; // Cells (th or td)
  className?: string; // Optional className for styling
}

// Props for TableCell
interface TableCellProps {
  children: ReactNode; // Cell content
  isHeader?: boolean; // If true, renders as <th>, otherwise <td>
  className?: string; // Optional className for styling
  colSpan?: number;
  align?: "left" | "right" | "center"; // Explicit alignment control
}

// Table Component
const Table: React.FC<TableProps> = ({ children, className, dir = "rtl" }) => {
  return (
    <table 
      className={`min-w-full divide-y divide-gray-200 dark:divide-gray-700 ${className}`} 
      dir={dir}
    >
      {children}
    </table>
  );
};

// TableHeader Component
const TableHeader: React.FC<TableHeaderProps> = ({ children, className }) => {
  return (
    <thead className={`bg-gray-50 dark:bg-gray-800 ${className}`}>
      {children}
    </thead>
  );
};

// TableBody Component
const TableBody: React.FC<TableBodyProps> = ({ children, className }) => {
  return <tbody className={`bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700 ${className}`}>{children}</tbody>;
};

// TableRow Component
const TableRow: React.FC<TableRowProps> = ({ children, className }) => {
  return (
    <tr className={`transition-colors hover:bg-gray-50 dark:hover:bg-black ${className}`}>
      {children}
    </tr>
  );
};

// TableCell Component
const TableCell: React.FC<TableCellProps> = ({
  children,
  isHeader = false,
  className,
  colSpan,
  align = "right", // Default to right for RTL
}) => {
  const CellTag = isHeader ? "th" : "td";
  
  // Determine alignment class based on direction and explicit alignment
  const getAlignmentClass = () => {
    if (align === "center") return "text-center";
    if (align === "left") return "text-left";
    return "text-right"; // Default to right for RTL
  };
  
  const baseClasses = isHeader
    ? `px-6 py-3 ${getAlignmentClass()} text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider`
    : `px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-gray-100 ${getAlignmentClass()}`;
    
  return (
    <CellTag 
      className={`${baseClasses} ${className || ''}`} 
      colSpan={colSpan}
    >
      {children}
    </CellTag>
  );
};

export { Table, TableHeader, TableBody, TableRow, TableCell };