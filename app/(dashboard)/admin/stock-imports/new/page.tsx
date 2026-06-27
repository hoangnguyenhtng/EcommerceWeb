"use client";

import React, { useEffect, useState } from "react";
import { DashboardSidebar } from "@/components";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { FaArrowLeft, FaPlus, FaTrash, FaSave } from "react-icons/fa";
import Link from "next/link";

interface Supplier {
  id: string;
  name: string;
}

interface Product {
  id: string;
  title: string;
  price: number;
  mainImage: string;
  sku: string | null;
  manufacturer: string;
}

interface ImportItemInput {
  productId: string;
  quantity: number;
  costPrice: number;
}

const NewStockImportPage = () => {
  const router = useRouter();
  const [suppliers, setSuppliers] = useState<Supplier[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [selectedSupplierId, setSelectedSupplierId] = useState("");
  const [notes, setNotes] = useState("");
  const [items, setItems] = useState<ImportItemInput[]>([
    { productId: "", quantity: 1, costPrice: 0 },
  ]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const fetchFormData = async () => {
      try {
        const [supRes, prodRes] = await Promise.all([
          fetch("/api/admin/suppliers"),
          fetch("/api/admin/products"),
        ]);
        if (supRes.ok) setSuppliers(await supRes.json());
        if (prodRes.ok) setProducts(await prodRes.json());
      } catch (err) {
        toast.error("Không thể tải thông tin khởi tạo");
      } finally {
        setLoading(false);
      }
    };
    fetchFormData();
  }, []);

  const handleAddItemRow = () => {
    setItems([...items, { productId: "", quantity: 1, costPrice: 0 }]);
  };

  const handleRemoveItemRow = (index: number) => {
    if (items.length === 1) {
      toast.error("Cần có ít nhất một sản phẩm trong phiếu nhập");
      return;
    }
    const newItems = [...items];
    newItems.splice(index, 1);
    setItems(newItems);
  };

  const handleItemChange = (index: number, field: keyof ImportItemInput, value: string | number) => {
    const newItems = [...items];
    
    if (field === "productId") {
      newItems[index].productId = value as string;
      // Auto fill costPrice based on selected product price if available (as a starting point, e.g. 70% of price)
      const prod = products.find((p) => p.id === value);
      if (prod) {
        newItems[index].costPrice = Math.round(prod.price * 0.7); // Giá vốn đề xuất = 70% giá bán lẻ
      }
    } else if (field === "quantity") {
      newItems[index].quantity = Math.max(1, parseInt(value as string) || 0);
    } else if (field === "costPrice") {
      newItems[index].costPrice = Math.max(0, parseInt(value as string) || 0);
    }

    setItems(newItems);
  };

  const totalCost = items.reduce((sum, item) => sum + item.quantity * item.costPrice, 0);

  const formatVND = (amount: number) => {
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
    }).format(amount * 25000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validations
    if (items.some((item) => !item.productId)) {
      toast.error("Vui lòng chọn sản phẩm cho tất cả các dòng");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/admin/stock-imports", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          supplierId: selectedSupplierId || null,
          notes,
          items,
        }),
      });

      if (res.ok) {
        toast.success("Tạo phiếu nhập hàng thành công! Đang chờ nhập kho.");
        router.push("/admin/stock-imports");
      } else {
        const err = await res.json();
        toast.error(err.error || "Có lỗi xảy ra khi tạo phiếu");
      }
    } catch (err) {
      toast.error("Không thể kết nối đến máy chủ");
    } finally {
      setSubmitting(false);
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
        <div className="flex items-center gap-x-4">
          <Link href="/admin/stock-imports">
            <button className="btn btn-circle btn-outline btn-sm">
              <FaArrowLeft />
            </button>
          </Link>
          <div>
            <h1 className="text-3xl font-bold text-gray-800">Tạo phiếu nhập kho</h1>
            <p className="text-sm text-gray-500 mt-1">
              Điền thông tin và danh sách sản phẩm để chuẩn bị nhập kho
            </p>
          </div>
        </div>

        {/* Form Container */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-y-6">
          <div className="grid grid-cols-3 gap-6 max-xl:grid-cols-1">
            {/* Left side - Items List (Col span 2) */}
            <div className="col-span-2 bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex flex-col gap-y-4 max-xl:col-span-1">
              <h2 className="text-lg font-bold text-gray-800">Danh sách sản phẩm nhập</h2>
              
              <div className="flex flex-col gap-y-4">
                {items.map((item, idx) => (
                  <div key={idx} className="flex items-end gap-x-3 bg-gray-50 p-4 rounded-xl border border-gray-200 relative max-sm:flex-col max-sm:items-stretch max-sm:gap-y-3">
                    {/* Product Dropdown */}
                    <div className="form-control flex-1">
                      <label className="label py-1">
                        <span className="label-text text-xs font-semibold text-gray-600">Sản phẩm</span>
                      </label>
                      <select
                        className="select select-bordered select-sm w-full text-sm"
                        value={item.productId}
                        onChange={(e) => handleItemChange(idx, "productId", e.target.value)}
                        required
                      >
                        <option value="" disabled>-- Chọn sản phẩm --</option>
                        {products.map((prod) => (
                          <option key={prod.id} value={prod.id}>
                            {prod.title} {prod.sku ? `(SKU: ${prod.sku})` : ""}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Quantity */}
                    <div className="form-control w-24 max-sm:w-full">
                      <label className="label py-1">
                        <span className="label-text text-xs font-semibold text-gray-600">Số lượng</span>
                      </label>
                      <input
                        type="number"
                        min="1"
                        className="input input-bordered input-sm w-full"
                        value={item.quantity}
                        onChange={(e) => handleItemChange(idx, "quantity", e.target.value)}
                        required
                      />
                    </div>

                    {/* Cost Price */}
                    <div className="form-control w-32 max-sm:w-full">
                      <label className="label py-1">
                        <span className="label-text text-xs font-semibold text-gray-600">Giá nhập ($)</span>
                      </label>
                      <input
                        type="number"
                        min="0"
                        className="input input-bordered input-sm w-full"
                        value={item.costPrice}
                        onChange={(e) => handleItemChange(idx, "costPrice", e.target.value)}
                        required
                      />
                    </div>

                    {/* Subtotal */}
                    <div className="form-control w-32 justify-center pb-2 max-sm:w-full max-sm:items-end">
                      <span className="text-xxs text-gray-400 font-semibold block uppercase">Thành tiền</span>
                      <span className="text-sm font-bold text-gray-800">
                        {formatVND(item.quantity * item.costPrice)}
                      </span>
                    </div>

                    {/* Remove button */}
                    <button
                      type="button"
                      onClick={() => handleRemoveItemRow(idx)}
                      className="btn btn-error btn-outline btn-sm btn-square max-sm:w-full"
                    >
                      <FaTrash className="text-xs" />
                    </button>
                  </div>
                ))}
              </div>

              {/* Add item row button */}
              <button
                type="button"
                onClick={handleAddItemRow}
                className="btn btn-outline btn-primary btn-sm flex items-center gap-x-2 w-fit mt-2"
              >
                <FaPlus /> Thêm sản phẩm
              </button>
            </div>

            {/* Right side - Supplier & Summary (Col span 1) */}
            <div className="flex flex-col gap-y-6">
              {/* Supplier Info */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex flex-col gap-y-4">
                <h2 className="text-lg font-bold text-gray-800">Thông tin phiếu nhập</h2>

                <div className="form-control w-full">
                  <label className="label">
                    <span className="label-text font-semibold text-gray-700">Nhà cung cấp</span>
                  </label>
                  <select
                    className="select select-bordered w-full"
                    value={selectedSupplierId}
                    onChange={(e) => setSelectedSupplierId(e.target.value)}
                  >
                    <option value="">-- Chọn nhà cung cấp (tùy chọn) --</option>
                    {suppliers.map((sup) => (
                      <option key={sup.id} value={sup.id}>
                        {sup.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-control w-full">
                  <label className="label">
                    <span className="label-text font-semibold text-gray-700">Ghi chú phiếu nhập</span>
                  </label>
                  <textarea
                    placeholder="Mô tả lý do nhập hàng, người tạo phiếu..."
                    className="textarea textarea-bordered h-24"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                  ></textarea>
                </div>
              </div>

              {/* Cost Summary */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex flex-col gap-y-4">
                <h2 className="text-lg font-bold text-gray-800">Tổng kết chi phí</h2>

                <div className="flex justify-between items-center py-2 border-b">
                  <span className="text-gray-500">Số lượng sản phẩm:</span>
                  <span className="font-semibold text-gray-800">
                    {items.reduce((sum, item) => sum + item.quantity, 0)}
                  </span>
                </div>

                <div className="flex justify-between items-center py-2 border-b">
                  <span className="text-gray-500">Số loại mặt hàng:</span>
                  <span className="font-semibold text-gray-800">{items.length}</span>
                </div>

                <div className="flex justify-between items-center py-2">
                  <span className="text-gray-800 font-bold">Tổng chi phí dự tính:</span>
                  <span className="text-xl font-extrabold text-blue-600">{formatVND(totalCost)}</span>
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={submitting}
                  className="btn btn-primary w-full text-white mt-4 flex items-center justify-center gap-x-2"
                >
                  {submitting ? (
                    <span className="loading loading-spinner loading-xs"></span>
                  ) : (
                    <FaSave />
                  )}
                  Lưu phiếu tạm
                </button>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default NewStockImportPage;
