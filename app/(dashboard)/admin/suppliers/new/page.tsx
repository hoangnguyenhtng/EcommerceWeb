"use client";

import React, { useState } from "react";
import { DashboardSidebar } from "@/components";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { FaArrowLeft, FaSave } from "react-icons/fa";
import Link from "next/link";

const NewSupplierPage = () => {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: "",
    contactName: "",
    phone: "",
    email: "",
    address: "",
    notes: "",
  });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim()) {
      toast.error("Vui lòng nhập tên nhà cung cấp");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/admin/suppliers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        toast.success("Thêm nhà cung cấp mới thành công");
        router.push("/admin/suppliers");
      } else {
        const data = await res.json();
        toast.error(data.error || "Có lỗi xảy ra khi tạo nhà cung cấp");
      }
    } catch (err) {
      toast.error("Không thể kết nối đến máy chủ");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-gray-50 flex justify-start max-w-screen-2xl mx-auto max-xl:flex-col min-h-screen">
      <DashboardSidebar />
      <div className="flex-1 flex flex-col p-6 gap-y-6 max-xl:px-4">
        {/* Navigation & Header */}
        <div className="flex items-center gap-x-4">
          <Link href="/admin/suppliers">
            <button className="btn btn-circle btn-outline btn-sm">
              <FaArrowLeft />
            </button>
          </Link>
          <div>
            <h1 className="text-3xl font-bold text-gray-800">Thêm nhà cung cấp</h1>
            <p className="text-sm text-gray-500 mt-1">Tạo thông tin đối tác cung cấp mới</p>
          </div>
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
                  value={formData.contactName}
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
                  value={formData.phone}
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
                value={formData.email}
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
                value={formData.address}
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
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              ></textarea>
            </div>

            {/* Buttons */}
            <div className="flex justify-end gap-x-3 border-t pt-6 mt-4">
              <Link href="/admin/suppliers">
                <button type="button" className="btn btn-ghost">
                  Hủy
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
                Lưu lại
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default NewSupplierPage;
