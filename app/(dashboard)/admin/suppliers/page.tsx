"use client";

import React, { useEffect, useState } from "react";
import { DashboardSidebar, CustomButton } from "@/components";
import Link from "next/link";
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaUser, FaPlus, FaTrash, FaEdit } from "react-icons/fa";
import toast from "react-hot-toast";

interface Supplier {
  id: string;
  name: string;
  email: string | null;
  phone: string | null;
  address: string | null;
  contactName: string | null;
  notes: string | null;
}

const SuppliersPage = () => {
  const [suppliers, setSuppliers] = useState<Supplier[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  const fetchSuppliers = async () => {
    try {
      const res = await fetch("/api/admin/suppliers");
      if (res.ok) {
        setSuppliers(await res.json());
      }
    } catch (e) {
      console.error(e);
      toast.error("Không thể tải danh sách nhà cung cấp");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSuppliers();
  }, []);

  const handleDelete = async (id: string, name: string) => {
    if (!confirm(`Bạn có chắc chắn muốn xóa nhà cung cấp "${name}"?`)) return;
    try {
      const res = await fetch(`/api/admin/suppliers/${id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        toast.success("Xóa nhà cung cấp thành công");
        fetchSuppliers();
      } else {
        const err = await res.json();
        toast.error(err.error || "Không thể xóa nhà cung cấp");
      }
    } catch (e) {
      toast.error("Đã xảy ra lỗi khi xóa");
    }
  };

  const filteredSuppliers = suppliers.filter(
    (sup) =>
      sup.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (sup.contactName && sup.contactName.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="bg-gray-50 flex justify-start max-w-screen-2xl mx-auto max-xl:flex-col min-h-screen">
      <DashboardSidebar />
      <div className="flex-1 flex flex-col p-6 gap-y-6 max-xl:px-4">
        {/* Title Block */}
        <div className="flex justify-between items-center max-sm:flex-col max-sm:items-start max-sm:gap-y-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">Nhà cung cấp</h1>
            <p className="text-sm text-gray-500 mt-1">
              Quản lý danh sách các nhà cung ứng thiết bị cho cửa hàng
            </p>
          </div>
          <Link href="/admin/suppliers/new">
            <button className="btn btn-primary flex items-center gap-x-2 text-white">
              <FaPlus /> Thêm nhà cung cấp
            </button>
          </Link>
        </div>

        {/* Content Card */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex flex-col gap-y-4">
          {/* Search bar */}
          <div className="flex max-w-md w-full">
            <input
              type="text"
              placeholder="Tìm kiếm theo tên nhà cung cấp hoặc người liên hệ..."
              className="input input-bordered w-full text-sm"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          {loading ? (
            <div className="flex justify-center items-center py-12">
              <span className="loading loading-spinner loading-lg text-blue-500"></span>
            </div>
          ) : filteredSuppliers.length > 0 ? (
            <div className="overflow-x-auto w-full">
              <table className="table table-md w-full">
                <thead>
                  <tr className="bg-gray-50 text-gray-700">
                    <th>Nhà cung cấp</th>
                    <th>Người liên hệ</th>
                    <th>Thông tin liên lạc</th>
                    <th>Địa chỉ</th>
                    <th>Ghi chú</th>
                    <th className="text-right">Hành động</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredSuppliers.map((sup) => (
                    <tr key={sup.id} className="hover">
                      <td>
                        <span className="font-bold text-gray-800 text-base block">{sup.name}</span>
                        <span className="text-xxs text-gray-400">ID: {sup.id}</span>
                      </td>
                      <td>
                        {sup.contactName ? (
                          <span className="flex items-center gap-x-1.5 text-sm text-gray-700 font-medium">
                            <FaUser className="text-gray-400 text-xs" /> {sup.contactName}
                          </span>
                        ) : (
                          <span className="text-gray-400 text-xs italic">Chưa có</span>
                        )}
                      </td>
                      <td>
                        <div className="flex flex-col gap-y-1 text-xs">
                          {sup.phone && (
                            <span className="flex items-center gap-x-1.5 text-gray-600">
                              <FaPhone className="text-gray-400" /> {sup.phone}
                            </span>
                          )}
                          {sup.email && (
                            <span className="flex items-center gap-x-1.5 text-gray-600">
                              <FaEnvelope className="text-gray-400" /> {sup.email}
                            </span>
                          )}
                          {!sup.phone && !sup.email && (
                            <span className="text-gray-400 italic">Chưa có</span>
                          )}
                        </div>
                      </td>
                      <td>
                        {sup.address ? (
                          <span className="flex items-start gap-x-1.5 text-xs text-gray-600 max-w-xs truncate block">
                            <FaMapMarkerAlt className="text-gray-400 mt-0.5 flex-shrink-0" />
                            {sup.address}
                          </span>
                        ) : (
                          <span className="text-gray-400 text-xs italic">Chưa có</span>
                        )}
                      </td>
                      <td className="max-w-xs truncate text-xs text-gray-500">
                        {sup.notes || "-"}
                      </td>
                      <td className="text-right">
                        <div className="flex justify-end gap-x-2">
                          <Link href={`/admin/suppliers/${sup.id}`}>
                            <button className="btn btn-outline btn-info btn-xs flex items-center gap-x-1">
                              <FaEdit /> Sửa
                            </button>
                          </Link>
                          <button
                            onClick={() => handleDelete(sup.id, sup.name)}
                            className="btn btn-outline btn-error btn-xs flex items-center gap-x-1"
                          >
                            <FaTrash /> Xóa
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="text-center py-12 text-gray-400">
              Không tìm thấy nhà cung cấp nào.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SuppliersPage;
