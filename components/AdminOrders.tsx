"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { FaEye, FaMagnifyingGlass } from "react-icons/fa6";

const statusConfig: Record<string, { label: string; cls: string }> = {
  processing: { label: "Đang xử lý", cls: "badge-info text-white" },
  delivered: { label: "Đã giao hàng", cls: "badge-success text-white" },
  cancelled: { label: "Đã hủy", cls: "badge-error text-white" },
  canceled: { label: "Đã hủy", cls: "badge-error text-white" },
  pending_payment: { label: "Chờ thanh toán", cls: "badge-warning text-white" },
  pending: { label: "Chờ xử lý", cls: "badge-ghost" },
};

const AdminOrders = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await fetch("/api/admin/orders");
        const data = await response.json();
        setOrders(Array.isArray(data) ? data : []);
      } catch (e) {
        setOrders([]);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  const filtered = orders.filter((o) => {
    const q = search.toLowerCase();
    return (
      o.name?.toLowerCase().includes(q) ||
      o.lastname?.toLowerCase().includes(q) ||
      o.id?.toLowerCase().includes(q) ||
      o.country?.toLowerCase().includes(q)
    );
  });

  return (
    <div className="flex-1 p-6 max-xl:px-4">
      <div className="flex justify-between items-center mb-6 max-sm:flex-col max-sm:gap-y-3">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Quản lý đơn hàng</h1>
          <p className="text-sm text-gray-500 mt-0.5">
            Tổng cộng: {orders.length} đơn hàng
          </p>
        </div>
        {/* Search */}
        <div className="relative">
          <FaMagnifyingGlass className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
          <input
            type="text"
            placeholder="Tìm kiếm đơn hàng..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none bg-white"
          />
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center items-center py-20">
          <span className="loading loading-spinner loading-lg text-blue-500" />
        </div>
      ) : (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="table table-md w-full">
              <thead className="bg-gray-50">
                <tr className="text-xs text-gray-500 uppercase tracking-wide">
                  <th>Mã đơn hàng</th>
                  <th>Khách hàng</th>
                  <th>Trạng thái</th>
                  <th>Tổng tiền</th>
                  <th>Ngày đặt</th>
                  <th className="text-right">Hành động</th>
                </tr>
              </thead>
              <tbody>
                {filtered.length > 0 ? (
                  filtered.map((order) => {
                    const sc = statusConfig[order?.status] || {
                      label: order?.status,
                      cls: "badge-ghost",
                    };
                    return (
                      <tr key={order?.id} className="hover border-b border-gray-50">
                        <td>
                          <span className="font-mono text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">
                            #{order?.id?.slice(0, 8)}...
                          </span>
                        </td>
                        <td>
                          <div>
                            <p className="font-semibold text-gray-800 text-sm">
                              {order?.name} {order?.lastname}
                            </p>
                            <p className="text-xs text-gray-400">{order?.country}</p>
                          </div>
                        </td>
                        <td>
                          <span className={`badge badge-sm font-semibold ${sc.cls}`}>
                            {sc.label}
                          </span>
                        </td>
                        <td>
                          <span className="font-bold text-gray-800 text-sm">
                            ${Number(order?.total ?? 0).toFixed(2)}
                          </span>
                        </td>
                        <td className="text-sm text-gray-500">
                          {new Date(Date.parse(order?.dateTime)).toLocaleDateString("vi-VN")}
                        </td>
                        <td className="text-right">
                          <Link
                            href={`/admin/orders/${order?.id}`}
                            className="btn btn-ghost btn-xs flex items-center gap-1 ml-auto"
                          >
                            <FaEye className="text-blue-500" />
                            Chi tiết
                          </Link>
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td colSpan={6} className="text-center py-12 text-gray-400">
                      {search ? "Không tìm thấy đơn hàng phù hợp" : "Chưa có đơn hàng nào"}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminOrders;
