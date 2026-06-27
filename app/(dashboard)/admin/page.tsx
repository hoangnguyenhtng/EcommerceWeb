"use client";

import { DashboardSidebar, StatsElement } from "@/components";
import React, { useEffect, useState } from "react";
import {
  FaBagShopping,
  FaTable,
  FaRegUser,
  FaWarehouse,
  FaTriangleExclamation,
  FaBoxesStacked,
  FaFolderOpen,
} from "react-icons/fa6";
import { MdAttachMoney } from "react-icons/md";
import Link from "next/link";
import Image from "next/image";
import dynamic from "next/dynamic";

const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

interface Stats {
  totalOrders: number;
  totalRevenue: number;
  totalProducts: number;
  totalUsers: number;
  lowStockCount: number;
  totalStock: number;
  totalCategories: number;
}

interface TopProduct {
  id: string;
  title: string;
  price: number;
  mainImage: string;
  manufacturer: string;
  inStock: number;
  salesCount: number;
}

interface RecentOrder {
  id: string;
  name: string;
  lastname: string;
  dateTime: string;
  status: string;
  total: number;
  city: string;
  country: string;
}

interface ChartData {
  categories: string[];
  data: number[];
}

const statusConfig: Record<string, { label: string; cls: string }> = {
  processing: { label: "Đang xử lý", cls: "badge-info text-white" },
  delivered: { label: "Đã giao", cls: "badge-success text-white" },
  cancelled: { label: "Đã hủy", cls: "badge-error text-white" },
  pending_payment: { label: "Chờ thanh toán", cls: "badge-warning text-white" },
  pending: { label: "Chờ xử lý", cls: "badge-ghost" },
};

const AdminDashboardPage = () => {
  const [stats, setStats] = useState<Stats>({
    totalOrders: 0,
    totalRevenue: 0,
    totalProducts: 0,
    totalUsers: 0,
    lowStockCount: 0,
    totalStock: 0,
    totalCategories: 0,
  });
  const [topProducts, setTopProducts] = useState<TopProduct[]>([]);
  const [recentOrders, setRecentOrders] = useState<RecentOrder[]>([]);
  const [lowStock, setLowStock] = useState<TopProduct[]>([]);
  const [chartData, setChartData] = useState<ChartData>({ categories: [], data: [] });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [statsRes, chartRes, topRes, orderRes, lowRes] = await Promise.all([
          fetch("/api/admin/dashboard/stats"),
          fetch("/api/admin/dashboard/revenue"),
          fetch("/api/admin/dashboard/top-products"),
          fetch("/api/admin/dashboard/recent-orders"),
          fetch("/api/admin/dashboard/low-stock"),
        ]);

        if (statsRes.ok) setStats(await statsRes.json());
        if (chartRes.ok) setChartData(await chartRes.json());
        if (topRes.ok) setTopProducts(await topRes.json());
        if (orderRes.ok) setRecentOrders(await orderRes.json());
        if (lowRes.ok) setLowStock(await lowRes.json());
      } catch (error) {
        console.error("Lỗi khi tải dữ liệu dashboard:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const formatUSD = (amount: number) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 2,
    }).format(amount);

  const chartOptions: ApexCharts.ApexOptions = {
    chart: {
      type: "area",
      toolbar: { show: false },
      background: "transparent",
    },
    colors: ["#3b82f6"],
    stroke: { curve: "smooth", width: 3 },
    fill: {
      type: "gradient",
      gradient: {
        shadeIntensity: 1,
        opacityFrom: 0.45,
        opacityTo: 0.03,
        stops: [0, 100],
      },
    },
    xaxis: {
      categories: chartData.categories,
      labels: {
        style: { colors: "#9ca3af", fontFamily: "inherit", fontSize: "11px" },
        rotate: -30,
      },
      axisBorder: { show: false },
      axisTicks: { show: false },
      tickAmount: 10,
    },
    yaxis: {
      labels: {
        formatter: (val) => `$${val.toFixed(0)}`,
        style: { colors: "#9ca3af", fontFamily: "inherit" },
      },
    },
    grid: { borderColor: "#f3f4f6", strokeDashArray: 4 },
    tooltip: {
      y: { formatter: (val) => `$${val.toFixed(2)}` },
    },
    dataLabels: { enabled: false },
  };

  const chartSeries = [{ name: "Doanh thu ($)", data: chartData.data }];

  if (loading) {
    return (
      <div className="bg-white flex justify-start max-w-screen-2xl mx-auto h-screen">
        <DashboardSidebar />
        <div className="flex-1 flex justify-center items-center">
          <div className="text-center">
            <span className="loading loading-spinner loading-lg text-blue-500" />
            <p className="text-gray-500 mt-4 text-sm">Đang tải dữ liệu...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 flex justify-start max-w-screen-2xl mx-auto max-xl:flex-col min-h-screen">
      <DashboardSidebar />
      <div className="flex-1 flex flex-col p-6 gap-y-6 overflow-hidden max-xl:px-4">

        {/* Page Title */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">Tổng quan hệ thống</h1>
            <p className="text-sm text-gray-500 mt-1">
              Dữ liệu thời gian thực · Cập nhật mới nhất
            </p>
          </div>
          <div className="text-xs text-gray-400 bg-white px-3 py-1.5 rounded-lg border border-gray-200">
            {new Date().toLocaleDateString("vi-VN", {
              weekday: "long",
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </div>
        </div>

        {/* Stats Grid - Row 1 */}
        <div className="grid grid-cols-4 gap-4 max-xl:grid-cols-2 max-md:grid-cols-1">
          <StatsElement
            title="Tổng doanh thu"
            value={formatUSD(stats.totalRevenue)}
            subText="Từ các đơn không bị hủy"
            trend="up"
            trendValue="14.2%"
            icon={<MdAttachMoney className="text-3xl text-blue-200" />}
          />
          <StatsElement
            title="Tổng đơn hàng"
            value={stats.totalOrders.toLocaleString("vi-VN")}
            subText="Tất cả trạng thái"
            trend="up"
            trendValue="8.5%"
            icon={<FaBagShopping className="text-2xl text-blue-200" />}
          />
          <StatsElement
            title="Tổng sản phẩm"
            value={stats.totalProducts.toLocaleString("vi-VN")}
            subText={`${stats.totalCategories} danh mục`}
            icon={<FaTable className="text-2xl text-blue-200" />}
          />
          <StatsElement
            title="Người dùng"
            value={stats.totalUsers.toLocaleString("vi-VN")}
            subText="Tài khoản đã đăng ký"
            icon={<FaRegUser className="text-2xl text-blue-200" />}
          />
        </div>

        {/* Stats Grid - Row 2 */}
        <div className="grid grid-cols-2 gap-4 max-md:grid-cols-1">
          <div className="h-28 bg-gradient-to-br from-emerald-500 to-teal-600 text-white flex flex-col justify-center p-6 rounded-xl shadow-md">
            <div className="flex justify-between items-center w-full mb-1">
              <h4 className="text-sm font-medium text-emerald-100 uppercase tracking-wider">Tổng tồn kho</h4>
              <FaBoxesStacked className="text-2xl text-emerald-200" />
            </div>
            <p className="text-3xl font-bold tracking-tight">
              {stats.totalStock.toLocaleString("vi-VN")}
            </p>
            <p className="text-xs text-emerald-100 mt-1">Tổng số lượng sản phẩm trong kho</p>
          </div>

          <Link href="/admin/inventory">
            <div className="h-28 bg-gradient-to-br from-amber-500 to-orange-600 text-white flex flex-col justify-center p-6 rounded-xl shadow-md cursor-pointer transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
              <div className="flex justify-between items-center w-full mb-1">
                <h4 className="text-sm font-medium text-amber-100 uppercase tracking-wider">Cần nhập hàng</h4>
                <FaTriangleExclamation className="text-2xl text-amber-200 animate-pulse" />
              </div>
              <p className="text-3xl font-bold tracking-tight">{stats.lowStockCount}</p>
              <p className="text-xs text-amber-100 mt-1">Sản phẩm sắp hết hàng (tồn ≤ 5)</p>
            </div>
          </Link>
        </div>

        {/* Charts & Low Stock Alerts */}
        <div className="grid grid-cols-3 gap-6 max-xl:grid-cols-1">
          {/* Revenue Chart */}
          <div className="col-span-2 bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col gap-y-4">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-lg font-bold text-gray-800">Biểu đồ doanh thu</h2>
                <p className="text-xs text-gray-400 mt-0.5">30 ngày gần nhất</p>
              </div>
              <span className="text-xs bg-blue-50 text-blue-600 font-semibold px-2.5 py-1 rounded-full">
                Doanh số theo ngày (USD)
              </span>
            </div>
            <div className="h-72 w-full">
              {chartData.categories.length > 0 ? (
                <Chart
                  options={chartOptions}
                  series={chartSeries}
                  type="area"
                  height="100%"
                  width="100%"
                />
              ) : (
                <div className="h-full flex flex-col justify-center items-center text-gray-400 gap-2">
                  <FaBagShopping className="text-3xl" />
                  <p className="text-sm">Chưa có dữ liệu bán hàng</p>
                </div>
              )}
            </div>
          </div>

          {/* Low Stock Alerts */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col gap-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-lg font-bold text-gray-800 flex items-center gap-x-2">
                <FaWarehouse className="text-amber-500" />
                Cảnh báo kho
              </h2>
              <Link
                href="/admin/stock-imports/new"
                className="text-xs text-blue-600 hover:underline font-semibold"
              >
                + Nhập hàng
              </Link>
            </div>
            <div className="flex flex-col gap-y-2.5 overflow-y-auto max-h-[280px] pr-1">
              {lowStock.length > 0 ? (
                lowStock.map((prod) => (
                  <div
                    key={prod.id}
                    className="flex justify-between items-center p-3 bg-amber-50 rounded-lg border border-amber-100 hover:bg-amber-100 transition duration-150"
                  >
                    <div className="flex items-center gap-x-3">
                      <Image
                        src={prod.mainImage ? `/${prod.mainImage}` : "/product_placeholder.jpg"}
                        alt={prod.title}
                        width={36}
                        height={36}
                        className="rounded object-cover flex-shrink-0"
                      />
                      <div>
                        <h4 className="text-xs font-semibold text-gray-800 truncate w-28">
                          {prod.title}
                        </h4>
                        <p className="text-xs text-gray-500">{prod.manufacturer}</p>
                      </div>
                    </div>
                    <span
                      className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                        prod.inStock === 0
                          ? "text-red-700 bg-red-100"
                          : "text-orange-700 bg-orange-100"
                      }`}
                    >
                      {prod.inStock === 0 ? "Hết hàng" : `Tồn: ${prod.inStock}`}
                    </span>
                  </div>
                ))
              ) : (
                <div className="text-center text-sm text-gray-400 py-10">
                  ✅ Tồn kho ổn định
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Tables */}
        <div className="grid grid-cols-2 gap-6 max-xl:grid-cols-1">
          {/* Recent Orders */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col gap-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-lg font-bold text-gray-800">Đơn hàng gần đây</h2>
              <Link href="/admin/orders" className="text-xs text-blue-600 hover:underline font-semibold">
                Xem tất cả →
              </Link>
            </div>
            <div className="overflow-x-auto">
              <table className="table table-sm w-full">
                <thead>
                  <tr className="text-xs text-gray-500 uppercase">
                    <th>Khách hàng</th>
                    <th>Thời gian</th>
                    <th>Tổng tiền</th>
                    <th>Trạng thái</th>
                  </tr>
                </thead>
                <tbody>
                  {recentOrders.length > 0 ? (
                    recentOrders.map((ord) => {
                      const sc = statusConfig[ord.status] || {
                        label: ord.status,
                        cls: "badge-ghost",
                      };
                      return (
                        <tr key={ord.id} className="hover">
                          <td className="font-semibold text-gray-800 text-sm">
                            {ord.name} {ord.lastname}
                            <span className="block text-xs text-gray-400 font-normal">
                              {ord.city}, {ord.country}
                            </span>
                          </td>
                          <td className="text-xs text-gray-500">
                            {new Date(ord.dateTime).toLocaleDateString("vi-VN")}
                          </td>
                          <td className="font-bold text-sm">{formatUSD(ord.total)}</td>
                          <td>
                            <span className={`badge badge-xs font-semibold ${sc.cls}`}>
                              {sc.label}
                            </span>
                          </td>
                        </tr>
                      );
                    })
                  ) : (
                    <tr>
                      <td colSpan={4} className="text-center py-8 text-gray-400 text-sm">
                        Chưa có đơn hàng nào
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Top Selling Products */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col gap-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-lg font-bold text-gray-800">Sản phẩm bán chạy</h2>
              <Link href="/admin/products" className="text-xs text-blue-600 hover:underline font-semibold">
                Quản lý →
              </Link>
            </div>
            <div className="overflow-x-auto">
              <table className="table table-sm w-full">
                <thead>
                  <tr className="text-xs text-gray-500 uppercase">
                    <th>Sản phẩm</th>
                    <th>Giá bán</th>
                    <th>Đã bán</th>
                    <th>Tồn kho</th>
                  </tr>
                </thead>
                <tbody>
                  {topProducts.length > 0 ? (
                    topProducts.map((prod) => (
                      <tr key={prod.id} className="hover">
                        <td className="flex items-center gap-x-2">
                          <Image
                            src={prod.mainImage ? `/${prod.mainImage}` : "/product_placeholder.jpg"}
                            alt={prod.title}
                            width={32}
                            height={32}
                            className="rounded object-cover flex-shrink-0"
                          />
                          <span className="font-semibold text-gray-800 truncate w-28 block text-xs">
                            {prod.title}
                          </span>
                        </td>
                        <td className="font-bold text-sm">{formatUSD(prod.price)}</td>
                        <td className="text-sm text-gray-600">{prod.salesCount ?? 0}</td>
                        <td>
                          <span
                            className={`badge badge-xs text-white font-bold ${
                              prod.inStock === 0
                                ? "badge-error"
                                : prod.inStock <= 5
                                ? "badge-warning"
                                : "badge-success"
                            }`}
                          >
                            {prod.inStock}
                          </span>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={4} className="text-center py-8 text-gray-400 text-sm">
                        Không có dữ liệu
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboardPage;
