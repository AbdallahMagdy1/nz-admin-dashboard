// app/presentation/components/dashboard/DashboardSidebar.tsx
"use client";
import React, { useState, createContext, useContext } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/app/shared/utils/cn";
import {
  IconReport, IconChevronDown, IconChevronRight, IconLogout, IconMenu2, IconX,
  IconBrandTabler, IconSettings, IconUserBolt
} from "@tabler/icons-react";
import Image from "next/image";
import { ThemeToggle } from "../ui/ThemeToggle"; // Import ThemeToggle
import { useAuth } from "../../hooks/useAuth";// Import useAuth

/* ---------- Sidebar context ---------- */
interface SidebarContextProps {
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
  isHovered: boolean;
  setIsHovered: React.Dispatch<React.SetStateAction<boolean>>;
}
const SidebarContext = createContext<SidebarContextProps | undefined>(undefined);

export const useSidebar = () => {
  const ctx = useContext(SidebarContext);
  if (!ctx) throw new Error("useSidebar must be used within a SidebarProvider");
  return ctx;
};

/* ---------- Sidebar shell ---------- */
interface SidebarProps {
  children: React.ReactNode;
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
}
export const Sidebar = ({ children, open, setOpen }: SidebarProps) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <SidebarContext.Provider value={{ open, setOpen, isHovered, setIsHovered }}>
      <motion.div
        className={cn(
          "bg-white dark:bg-neutral-800 h-screen flex flex-col border-r border-neutral-200 dark:border-neutral-700",
          "fixed inset-y-0 left-0 z-30 lg:relative lg:z-auto",
          open ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        )}
        animate={{ width: open || isHovered ? 256 : 80 }}
        transition={{ duration: 0.2, ease: "easeInOut" }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {children}
      </motion.div>
    </SidebarContext.Provider>
  );
};

export const SidebarBody = ({ children, className }: { children: React.ReactNode; className?: string }) => (
  <div className={cn("flex flex-col flex-1 p-4", className)}>{children}</div>
);

export const SidebarLink = ({ link, className }: { link: { label: string; href: string; icon: React.ReactNode }; className?: string }) => {
  const { open, isHovered } = useSidebar();
  const pathname = usePathname();
  const isActive = pathname === link.href;
  const shouldShowText = open || isHovered;

  return (
    <Link
      href={link.href}
      className={cn(
        "flex items-center p-3 rounded-lg text-sm font-medium transition-colors",
        isActive
          ? "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300"
          : "text-neutral-700 hover:bg-blue-50 hover:text-blue-700 dark:text-neutral-200 dark:hover:bg-blue-900/20 dark:hover:text-blue-300",
        className
      )}
    >
      {link.icon}
      <AnimatePresence>
        {shouldShowText && (
          <motion.span
            initial={{ opacity: 0, width: 0 }}
            animate={{ opacity: 1, width: "auto" }}
            exit={{ opacity: 0, width: 0 }}
            transition={{ duration: 0.15 }}
            className="ml-3 whitespace-nowrap overflow-hidden"
          >
            {link.label}
          </motion.span>
        )}
      </AnimatePresence>
    </Link>
  );
};

/* ---------- Public API: DashboardSidebar (provider wrapper) ---------- */
interface UserData { EmpName: string; UserName: string; }
interface DashboardSidebarProps {
  userData: UserData;
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}

const DashboardSidebar = ({ userData, isOpen, setIsOpen }: DashboardSidebarProps) => {
  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-20 lg:hidden" onClick={() => setIsOpen(false)} />
      )}

      {/* Provide context here */}
      <Sidebar open={isOpen} setOpen={setIsOpen}>
        <DashboardSidebarContent userData={userData} />
      </Sidebar>
    </>
  );
};

/* ---------- Inner content that CONSUMES the context ---------- */
const DashboardSidebarContent = ({ userData }: { userData: UserData }) => {
  const [reportsOpen, setReportsOpen] = useState(false);
  const { open, isHovered, setOpen } = useSidebar(); // safe now – inside provider
  const { logout } = useAuth(); // Destructure logout from useAuth
  const shouldExpand = open || isHovered;

  const mainLinks = [
    { label: "Dashboard", href: "/dashboard", icon: <IconBrandTabler className="h-5 w-5 shrink-0 text-neutral-700 dark:text-neutral-200" /> },
    { label: "Profile", href: "/dashboard/profile", icon: <IconUserBolt className="h-5 w-5 shrink-0 text-neutral-700 dark:text-neutral-200" /> },
    { label: "Settings", href: "/dashboard/settings", icon: <IconSettings className="h-5 w-5 shrink-0 text-neutral-700 dark:text-neutral-200" /> },
  ];

  const reportLinks = [
    { label: "أسعار ومخزون", href: "/dashboard/reports/prices-stock", icon: <span>📊</span> },
    { label: "كشف حساب", href: "/dashboard/reports/account-statement", icon: <span>📝</span> },
    { label: "ارصده الحسابات", href: "/dashboard/reports/account-balances", icon: <span>💰</span> },
    { label: "كارت حركه الصنف", href: "/dashboard/reports/item-movement", icon: <span>📦</span> },
    { label: "متوسط البيع اليومي", href: "/dashboard/reports/daily-sales-avg", icon: <span>📈</span> },
    { label: "التقرير الشهري", href: "/dashboard/reports/monthly-report", icon: <span>📅</span> },
  ];

  return (
    <SidebarBody className="justify-between gap-10">
      <div className="flex flex-1 flex-col overflow-x-hidden overflow-y-auto">
        {/* Logo */}
        <div className={`flex items-center ${shouldExpand ? 'justify-start px-2' : "justify-center"}  `}>
          <Link href="/dashboard" className="flex items-center space-x-2">
            <div className="h-8 w-8 rounded-tl-lg rounded-tr-sm rounded-br-lg rounded-bl-sm bg-blue-600 flex justify-center items-center" >
              <Image src={'/nozom_logo.png'} alt={"logo"} width={55} height={55} objectFit="cover" />
            </div>
            {shouldExpand && (
              <motion.span whileInView="show" 
              transition={{
                duration: 0.5, delay: 0.2,
                ease: "easeOut",
              }} initial={{ opacity: 0 }} animate={{ opacity: 1 } } className="font-semibold text-lg text-black dark:text-white">
                Elnozom
              </motion.span>
            )}
          </Link>
          <button className="lg:hidden p-1 rounded-md hover:bg-gray-100 dark:hover:bg-neutral-700" onClick={() => setOpen(false)}>
            <IconX className="h-5 w-5" />
          </button>
        </div>

        {/* Nav */}
        <div className="mt-8 flex flex-col gap-2">
          {mainLinks.map((link, idx) => (<SidebarLink key={idx} link={link} />))}

          {/* Reports */}
          <div>
            <button
              onClick={() => setReportsOpen(!reportsOpen)}
              className="flex items-center justify-between w-full p-3 rounded-lg text-sm font-medium text-neutral-700 hover:bg-blue-50 hover:text-blue-700 dark:text-neutral-200 dark:hover:bg-blue-900/20 dark:hover:text-blue-300"
            >
              <div className="flex items-center">
                <IconReport className="h-5 w-5 shrink-0 text-neutral-700 dark:text-neutral-200" />
                {shouldExpand && <span className="ml-3">تقارير</span>}
              </div>
              {shouldExpand && (reportsOpen ? <IconChevronDown className="h-4 w-4" /> : <IconChevronRight className="h-4 w-4" />)}
            </button>

            <AnimatePresence>
              {reportsOpen && shouldExpand && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="overflow-hidden"
                >
                  <div className="pl-9 mt-1 space-y-1">
                    {reportLinks.map((link, idx) => (<SidebarLink key={idx} link={link} />))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* User profile */}
      <div className={`py-4 border-t flex ${shouldExpand ? 'justify-start' : 'justify-center'} flex-col border-neutral-200 dark:border-neutral-700`}>
        <div className="flex items-center">
          <div className="flex-shrink-0">
            <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-medium">
              {userData?.EmpName?.charAt(0)?.toUpperCase()}
            </div>
          </div>
          {shouldExpand && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="ml-3">
              <p className="text-sm font-medium text-neutral-900 dark:text-white">{userData?.EmpName}</p>
              <p className="text-xs font-medium text-neutral-500 dark:text-neutral-400">{userData?.UserName}</p>
            </motion.div>
          )}
        </div>

        <button
          onClick={logout} // Call logout function
          className={`flex items-center ${isHovered ? 'justify-start' : 'justify-center'} w-full p-3 mt-3 rounded-lg text-sm font-medium text-neutral-700 hover:bg-red-50 hover:text-red-700 dark:text-neutral-200 dark:hover:bg-red-900/20 dark:hover:text-red-300`}>
          <IconLogout className="h-5 w-5 shrink-0" />
          {shouldExpand && <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="ml-3">Logout</motion.span>}
        </button>
      </div>
    </SidebarBody>
  );
};

/* ---------- Navbar (unchanged publicly) ---------- */
interface DashboardNavbarProps { userData: UserData; setSidebarOpen: (open: boolean) => void; }
const DashboardNavbar = ({ userData, setSidebarOpen }: DashboardNavbarProps) => {
  const router = useRouter();
  const pathname = usePathname();
  const currentLocale = pathname.split('/')[1] === 'ar' ? 'ar' : 'en'; // Simple locale detection from path

  const toggleLanguage = () => {
    const newLocale = currentLocale === 'ar' ? 'en' : 'ar';
    // Construct the new path with the toggled locale
    const newPath = `/${newLocale}${pathname.substring(currentLocale.length + 1)}`;
    router.push(newPath);
  };

  return (
    <header className="bg-white dark:bg-neutral-800 shadow-sm flex justify-between">
      <div className="flex justify-between items-center w-[60%] px-5">
        <Image src={'/nz.svg'} alt="nz" width={50} height={50} color="blue" />
        <h1 className="text-[10px] sm:text-2xl font-bold text-gray-900dark:text-white">
          {currentLocale === "ar" ? `مرحباً بعودتك، ${userData?.EmpName}!` : `Welcome back, ${userData?.EmpName}!`}
        </h1>
      </div>
      <div className="flex justify-between px-4 py-3">
        <div className="flex items-center space-x-4">
          <button
            onClick={toggleLanguage}
            className="flex items-center px-3 py-2 rounded-md text-sm font-medium text-neutral-700 hover:bg-gray-100 hover:text-neutral-900 dark:text-neutral-200 dark:hover:bg-neutral-700 dark:hover:text-white"
          >
            <span className="mr-1">🌐</span>
            {currentLocale === "ar" ? "English" : "العربية"}
          </button>
          <ThemeToggle /> {/* Add ThemeToggle here */}
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-medium">
                {userData?.EmpName?.charAt(0)?.toUpperCase()}
              </div>
            </div>
            <div className="ml-3 hidden md:block">
              <p className="text-sm font-medium text-neutral-700 dark:text-neutral-200">{userData?.EmpName}</p>
              <p className="text-xs font-medium text-neutral-500 dark:text-neutral-400">{userData?.UserName}</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default DashboardSidebar;
export { DashboardNavbar };
