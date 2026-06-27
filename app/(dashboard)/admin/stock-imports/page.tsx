"use client";

import React, { useEffect, useState } from "react";
import { DashboardSidebar } from "@/components";
import Link from "next/link";
import { FaPlus, FaEye, FaFileInvoiceDollar, FaCalendarAlt, FaClock } from "react-icons/fa";
import toast from "react-hot-toast";

interface Supplier {
  name: string;
}

interface StockImport {
  id: string;
  code: string;
  supplierId: string | null;
  supplier: Supplier | null;
  totalCost: number;
  notes: string | null;
  status: "pending" | "completed" | "cancelled";
  importedBy: string | null;
  importedAt: string | null;
  createdAt: string;
}

const StockImportsPage = () => {
  const [imports, setImports] = useState<StockImport[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchImports = async () => {
    try {
      const res = await fetch("/api/admin/stock-imports");
      if (res.ok) {
        setImports(await res.json());
      }
    } catch (e) {
      console.error(e);
      toast.error("Không thể tải danh sách phiếu nhập");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchImports();
  }, []);

  const formatVND = (amount: number) => {
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
    }).format(amount * 25000); // Giả lập tỷ giá 25k/USD
  };

  return (
    <div className="bg-gray-50 flex justify-start max-w-screen-2xl mx-auto max-xl:flex-col min-h-screen">
      <DashboardSidebar />
      <div className="flex-1 flex flex-col p-6 gap-y-6 max-xl:px-4">
        {/* Title block */}
        <div className="flex justify-between items-center max-sm:flex-col max-sm:items-start max-sm:gap-y-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">Nhập hàng</h1>
            <p className="text-sm text-gray-500 mt-1">
              Quản lý lịch sử nhập hàng và bổ sung tồn kho sản phẩm
            </p>
          </div>
          <Link href="/admin/stock-imports/new">
            <button className="btn btn-primary flex items-center gap-x-2 text-white">
              <FaPlus /> Tạo phiếu nhập kho
            </button>
          </Link>
        </div>

        {/* Content Card */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex flex-col gap-y-4">
          {loading ? (
            <div className="flex justify-center items-center py-12">
              <span className="loading loading-spinner loading-lg text-blue-500"></span>
            </div>
          ) : imports.length > 0 ? (
            <div className="overflow-x-auto w-full">
              <table className="table table-md w-full">
                <thead>
                  <tr className="bg-gray-50 text-gray-700">
                    <th>Mã phiếu</th>
                    <th>Nhà cung cấp</th>
                    <th>Tổng tiền</th>
                    <th>Trạng thái</th>
                    <th>Ngày tạo</th>
                    <th>Nhập thực tế</th>
                    <th className="text-right">Hành động</th>
                  </tr>
                </thead>
                <tbody>
                  {imports.map((imp) => (
                    <tr key={imp.id} className="hover">
                      <td>
                        <div className="flex items-center gap-x-2">
                          <FaFileInvoiceDollar className="text-blue-500 text-lg" />
                          <div>
                            <span className="font-bold text-gray-800 block">{imp.code}</span>
                            <span className="text-xxs text-gray-400 font-normal">ID: {imp.id}</span>
                          </div>
                        </div>
                      </td>
                      <td>
                        {imp.supplier ? (
                          <span className="font-medium text-gray-700">{imp.supplier.name}</span>
                        ) : (
                          <span className="text-gray-400 italic">Nhà cung cấp vãng lai</span>
                        )}
                      </td>
                      <td className="font-bold text-gray-800">
                        {formatVND(imp.totalCost)}
                      </td>
                      <td>
                        <span
                          className={`badge badge-sm font-semibold text-white ${
                            imp.status === "completed"
                              ? "badge-success"
                              : imp.status === "pending"
                              ? "badge-warning"
                              : "badge-error"
                          }`}
                        >
                          {imp.status === "completed"
                            ? "Đã nhập kho"
                            : imp.status === "pending"
                            ? "Chờ duyệt"
                            : "Đã hủy"}
                        </span>
                      </td>
                      <td>
                        <div className="flex items-center gap-x-1.5 text-xs text-gray-600">
                          <FaCalendarAlt className="text-gray-400" />
                          {new Date(imp.createdAt).toLocaleDateString("vi-VN")}
                        </div>
                      </td>
                      <td>
                        {imp.importedAt ? (
                          <div className="flex flex-col text-xxs text-gray-600">
                            <span className="flex items-center gap-x-1 font-semibold text-gray-700">
                              <FaClock className="text-gray-400" />
                              {new Date(imp.importedAt).toLocaleDateString("vi-VN")}
                            </span>
                            <span>Bởi: {imp.importedBy || "Admin"}</span>
                          </div>
                        ) : (
                          <span className="text-gray-400 text-xs italic">Chưa nhập</span>
                        )}
                      </td>
                      <td className="text-right">
                        <Link href={`/admin/stock-imports/${imp.id}`}>
                          <button className="btn btn-outline btn-info btn-xs flex items-center gap-x-1">
                            <FaEye /> Chi tiết
                          </button>
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="text-center py-12 text-gray-400">
              Chưa có phiếu nhập hàng nào được tạo.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default StockImportsPage;
