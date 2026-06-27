// *********************
// Role of the component: Sidebar on admin dashboard page
// Name of the component: DashboardSidebar.tsx
// Developer: Aleksandar Kuzmanovic
// Version: 1.0
// Component call: <DashboardSidebar />
// Input parameters: no input parameters
// Output: sidebar for admin dashboard page
// *********************

"use client";

import React from "react";
import { MdDashboard, MdCategory } from "react-icons/md";
import { FaTable, FaRegUser, FaGear, FaBagShopping, FaWarehouse, FaTruck, FaFileImport } from "react-icons/fa6";
import Link from "next/link";
import { usePathname } from "next/navigation";

const DashboardSidebar = () => {
  const pathname = usePathname();

  const menuItems = [
    { href: "/admin", label: "Dashboard", icon: <MdDashboard className="text-2xl" /> },
    { href: "/admin/orders", label: "Đơn hàng", icon: <FaBagShopping className="text-2xl" /> },
    { href: "/admin/products", label: "Sản phẩm", icon: <FaTable className="text-2xl" /> },
    { href: "/admin/categories", label: "Danh mục", icon: <MdCategory className="text-2xl" /> },
    { href: "/admin/inventory", label: "Tồn kho", icon: <FaWarehouse className="text-2xl" /> },
    { href: "/admin/stock-imports", label: "Nhập hàng", icon: <FaFileImport className="text-2xl" /> },
    { href: "/admin/suppliers", label: "Nhà cung cấp", icon: <FaTruck className="text-2xl" /> },
    { href: "/admin/users", label: "Người dùng", icon: <FaRegUser className="text-2xl" /> },
    { href: "/admin/settings", label: "Cài đặt", icon: <FaGear className="text-2xl" /> },
  ];

  return (
    <div className="xl:w-[400px] bg-blue-500 min-h-screen max-xl:w-full text-white flex flex-col py-4 shadow-lg">
      <div className="px-6 py-4 border-b border-blue-400 mb-4">
        <h2 className="text-2xl font-bold tracking-wider text-center uppercase">Singitronic</h2>
        <p className="text-xs text-blue-200 text-center mt-1">Hệ thống quản trị Cửa hàng</p>
      </div>
      <div className="flex flex-col gap-y-1">
        {menuItems.map((item) => {
          const isActive = pathname === item.href || (item.href !== "/admin" && pathname?.startsWith(item.href));
          return (
            <Link href={item.href} key={item.href}>
              <div
                className={`flex gap-x-4 w-full cursor-pointer items-center py-4 pl-6 text-lg transition-all duration-200 hover:bg-blue-600 ${
                  isActive ? "bg-blue-700 font-semibold border-l-4 border-white pl-5" : "font-normal"
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default DashboardSidebar;
