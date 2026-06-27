"use client";

import React, { use, useEffect, useState } from "react";
import { DashboardSidebar } from "@/components";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { FaArrowLeft, FaSave, FaTrash } from "react-icons/fa";
import Link from "next/link";

interface SupplierDetailsProps {
  params: Promise<{ id: string }>;
}

interface Supplier {
  id: string;
  name: string;
  email: string | null;
  phone: string | null;
  address: string | null;
  contactName: string | null;
  notes: string | null;
}

const EditSupplierPage = ({ params }: SupplierDetailsProps) => {
  const { id } = use(params);
  const router = useRouter();
  const [formData, setFormData] = useState<Supplier>({
    id: "",
    name: "",
    contactName: "",
    phone: "",
    email: "",
    address: "",
    notes: "",
  });
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const fetchSupplier = async () => {
      try {
        const res = await fetch(`/api/admin/suppliers/${id}`);
        if (res.ok) {
          const data = await res.json();
          setFormData({
            id: data.id || "",
            name: data.name || "",
            contactName: data.contactName || "",
            phone: data.phone || "",
            email: data.email || "",
            address: data.address || "",
            notes: data.notes || "",
          });
        } else {
          toast.error("Không tìm thấy nhà cung cấp");
          router.push("/admin/suppliers");
        }
      } catch (err) {
        toast.error("Có lỗi xảy ra khi tải thông tin");
      } finally {
        setLoading(false);
      }
    };

    fetchSupplier();
  }, [id, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim()) {
      toast.error("Vui lòng nhập tên nhà cung cấp");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch(`/api/admin/suppliers/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        toast.success("Cập nhật nhà cung cấp thành công");
        router.push("/admin/suppliers");
      } else {
        const data = await res.json();
        toast.error(data.error || "Có lỗi xảy ra khi cập nhật");
      }
    } catch (err) {
      toast.error("Không thể kết nối đến máy chủ");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async () => {
    if (!confirm(`Bạn có chắc chắn muốn xóa nhà cung cấp "${formData.name}"?`)) return;
    try {
      const res = await fetch(`/api/admin/suppliers/${id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        toast.success("Xóa nhà cung cấp thành công");
        router.push("/admin/suppliers");
      } else {
        const err = await res.json();
        toast.error(err.error || "Không thể xóa nhà cung cấp");
      }
    } catch (e) {
      toast.error("Có lỗi xảy ra khi xóa");
    }
  };

  if (loading) {
    return (
      <div className="bg-gray-50 flex justify-start max-w-screen-2xl mx-auto max-xl:flex-col min-h-screen">
        <DashboardSidebar />
        <div className="flex-1 flex justify-center items-center">
          <span className="loading loading-spinner loading-lg text-blue-500"></span>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 flex justify-start max-w-screen-2xl mx-auto max-xl:flex-col min-h-screen">
      <DashboardSidebar />
      <div className="flex-1 flex flex-col p-6 gap-y-6 max-xl:px-4">
        {/* Navigation & Header */}
        <div className="flex justify-between items-center w-full max-w-2xl">
          <div className="flex items-center gap-x-4">
            <Link href="/admin/suppliers">
              <button className="btn btn-circle btn-outline btn-sm">
                <FaArrowLeft />
              </button>
            </Link>
            <div>
              <h1 className="text-3xl font-bold text-gray-800">Chi tiết nhà cung cấp</h1>
              <p className="text-sm text-gray-500 mt-1">Chỉnh sửa hoặc xóa thông tin nhà cung cấp</p>
            </div>
          </div>
          <button
            onClick={handleDelete}
            className="btn btn-error btn-outline btn-sm flex items-center gap-x-1"
          >
            <FaTrash /> Xóa đối tác
          </button>
        </div>

        {/* Form Card */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 max-w-2xl w-full">
          <form onSubmit={handleSubmit} className="flex flex-col gap-y-6">
            <div className="form-control w-full">
              <label className="label">
                <span className="label-text font-semibold text-gray-700">Tên nhà cung cấp *</span>
              </label>
              <input
                type="text"
                placeholder="Ví dụ: Công ty TNHH Sony Việt Nam"
                className="input input-bordered w-full"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-4 max-sm:grid-cols-1">
              <div className="form-control w-full">
                <label className="label">
                  <span className="label-text font-semibold text-gray-700">Người liên hệ</span>
                </label>
                <input
                  type="text"
                  placeholder="Họ và tên"
                  className="input input-bordered w-full"
                  value={formData.contactName || ""}
                  onChange={(e) => setFormData({ ...formData, contactName: e.target.value })}
                />
              </div>

              <div className="form-control w-full">
                <label className="label">
                  <span className="label-text font-semibold text-gray-700">Số điện thoại</span>
                </label>
                <input
                  type="text"
                  placeholder="Số điện thoại di động/bàn"
                  className="input input-bordered w-full"
                  value={formData.phone || ""}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                />
              </div>
            </div>

            <div className="form-control w-full">
              <label className="label">
                <span className="label-text font-semibold text-gray-700">Địa chỉ Email</span>
              </label>
              <input
                type="email"
                placeholder="example@supplier.com"
                className="input input-bordered w-full"
                value={formData.email || ""}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            </div>

            <div className="form-control w-full">
              <label className="label">
                <span className="label-text font-semibold text-gray-700">Địa chỉ trụ sở/kho</span>
              </label>
              <input
                type="text"
                placeholder="Số nhà, tên đường, phường/xã, quận/huyện, tỉnh/thành phố"
                className="input input-bordered w-full"
                value={formData.address || ""}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              />
            </div>

            <div className="form-control w-full">
              <label className="label">
                <span className="label-text font-semibold text-gray-700">Ghi chú</span>
              </label>
              <textarea
                placeholder="Thông tin thêm về chính sách chiết khấu, thời gian giao hàng..."
                className="textarea textarea-bordered h-28"
                value={formData.notes || ""}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              ></textarea>
            </div>

            {/* Buttons */}
            <div className="flex justify-end gap-x-3 border-t pt-6 mt-4">
              <Link href="/admin/suppliers">
                <button type="button" className="btn btn-ghost">
                  Quay lại
                </button>
              </Link>
              <button
                type="submit"
                disabled={submitting}
                className="btn btn-primary text-white flex items-center gap-x-2"
              >
                {submitting ? (
                  <span className="loading loading-spinner loading-xs"></span>
                ) : (
                  <FaSave />
                )}
                Cập nhật
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default EditSupplierPage;
