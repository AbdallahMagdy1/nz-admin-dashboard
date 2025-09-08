'use client'

// In your dashboard layout
import { useState } from "react";
import DashboardSidebar, { DashboardNavbar } from "../presentation/components/dashboard/DashboardSidebar";
import { useAuth } from "../presentation/hooks/useAuth";
import { DashboardDataProvider } from "../presentation/context/DashboardDataContext";

export default function DashboardLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { userData } = useAuth();


  return (

    <DashboardDataProvider>
      <div className="flex h-screen bg-gray-100 dark:bg-neutral-900">
        <DashboardSidebar
          userData={userData}
          isOpen={sidebarOpen}
          setIsOpen={setSidebarOpen}
        />

        <div className="flex flex-col flex-1 overflow-hidden">
          <DashboardNavbar
            userData={userData}
            setSidebarOpen={setSidebarOpen}
          />

          <main className="flex-1 overflow-x-hidden p-4">
            {children}
          </main>
        </div>
      </div>
    </DashboardDataProvider>

  );
}