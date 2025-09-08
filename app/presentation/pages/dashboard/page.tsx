// src/app/dashboard/page.tsx
'use client';

import { useAuth } from "../../hooks/useAuth";

export default function DashboardPage() {
  const { userData } = useAuth();

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
        Welcome back, {userData?.EmpName}!
      </h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Dashboard cards */}
        {[1, 2, 3, 4, 5, 6].map((item) => (
          <div key={item} className="bg-white dark:bg-neutral-800 rounded-lg shadow p-6">
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
              Card {item}
            </h3>
            <p className="text-gray-500 dark:text-gray-400">
              This is some sample content for your dashboard.
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}