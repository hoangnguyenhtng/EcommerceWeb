"use client";

import React, { useEffect, useState } from "react";
import { DashboardSidebar } from "@/components";
import Image from "next/image";
import { FaWarehouse, FaSearch, FaHistory, FaEdit, FaTimes, FaCheck, FaSortAmountDown, FaFileAlt } from "react-icons/fa";
import toast from "react-hot-toast";

interface Category {
  name: string;
}

interface Product {
  id: string;
  title: string;
  sku: string | null;
  mainImage: string;
  manufacturer: string;
  price: number;
  costPrice: number | null;
  inStock: number;
  category: Category | null;
}

interface StockLog {
  id: string;
  productId: string;
  type: "import" | "sale" | "adjustment" | "return";
  quantity: number;
  reference: string | null;
  notes: string | null;
  createdAt: string;
  product: {
    title: string;
    mainImage: string;
    sku: string | null;
  } | null;
}

const InventoryPage = () => {
  const [activeTab, setActiveTab] = useState<"current" | "logs">("current");
  const [products, setProducts] = useState<Product[]>([]);
  const [logs, setLogs] = useState<StockLog[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Search & Filters
  const [searchTerm, setSearchTerm] = useState("");
  const [stockFilter, setStockFilter] = useState<"all" | "out" | "low" | "ok">("all");

  // Inline adjustment state
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [adjustQty, setAdjustQty] = useState(0);
  const [adjustNote, setAdjustNote] = useState("");
  const [submittingAdjust, setSubmittingAdjust] = useState(false);

  const fetchInventoryData = async () => {
    setLoading(true);
    try {
      const [prodRes, logsRes] = await Promise.all([
        fetch("/api/admin/products"),
        fetch("/api/admin/stock-logs"),
      ]);

      if (prodRes.ok) setProducts(await prodRes.json());
      if (logsRes.ok) setLogs(await logsRes.json());
    } catch (e) {
      toast.error("Không thể tải thông tin tồn kho");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInventoryData();
  }, []);

  const handleAdjustStock = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedProduct) return;
    if (adjustQty === 0) {
      toast.error("Vui lòng nhập số lượng thay đổi khác 0");
      return;
    }

    // Check if resulting stock is negative
    if (selectedProduct.inStock + adjustQty < 0) {
      toast.error("Lượng tồn kho sau điều chỉnh không thể âm!");
      return;
    }

    setSubmittingAdjust(true);
    try {
      const res = await fetch("/api/admin/stock-logs/adjust", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          productId: selectedProduct.id,
          quantity: adjustQty,
          notes: adjustNote || "Điều chỉnh tồn kho thủ công",
        }),
      });

      if (res.ok) {
        toast.success("Điều chỉnh tồn kho thành công!");
        setSelectedProduct(null);
        setAdjustQty(0);
        setAdjustNote("");
        fetchInventoryData();
      } else {
        const err = await res.json();
        toast.error(err.error || "Điều chỉnh kho thất bại");
      }
    } catch (e) {
      toast.error("Lỗi kết nối");
    } finally {
      setSubmittingAdjust(false);
    }
  };

  const formatVND = (amount: number) => {
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
    }).format(amount * 25000);
  };

  // Filter products
  const filteredProducts = products.filter((prod) => {
    const matchesSearch = prod.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          (prod.sku && prod.sku.toLowerCase().includes(searchTerm.toLowerCase()));
    
    if (!matchesSearch) return false;

    if (stockFilter === "out") return prod.inStock === 0;
    if (stockFilter === "low") return prod.inStock > 0 && prod.inStock <= 5;
    if (stockFilter === "ok") return prod.inStock > 5;
    return true; // "all"
  });

  return (
    <div className="bg-gray-50 flex justify-start max-w-screen-2xl mx-auto max-xl:flex-col min-h-screen">
      <DashboardSidebar />
      <div className="flex-1 flex flex-col p-6 gap-y-6 max-xl:px-4">
        {/* Title */}
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Tồn kho</h1>
          <p className="text-sm text-gray-500 mt-1">
            Theo dõi, kiểm kê hàng hóa và quản lý biến động kho hàng
          </p>
        </div>

        {/* Tabs switcher */}
        <div className="tabs tabs-boxed bg-white border w-fit p-1 rounded-xl">
          <button
            onClick={() => setActiveTab("current")}
            className={`tab tab-md rounded-lg font-semibold flex items-center gap-x-2 transition-all ${
              activeTab === "current" ? "tab-active bg-blue-500 text-white" : "text-gray-500 hover:text-blue-500"
            }`}
          >
            <FaWarehouse /> Trạng thái kho hàng
          </button>
          <button
            onClick={() => setActiveTab("logs")}
            className={`tab tab-md rounded-lg font-semibold flex items-center gap-x-2 transition-all ${
              activeTab === "logs" ? "tab-active bg-blue-500 text-white" : "text-gray-500 hover:text-blue-500"
            }`}
          >
            <FaHistory /> Lịch sử nhập xuất
          </button>
        </div>

        {/* Tab content 1 - Current Inventory */}
        {activeTab === "current" && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex flex-col gap-y-4">
            {/* Search & Filters bar */}
            <div className="flex justify-between items-center gap-x-4 max-sm:flex-col max-sm:items-stretch max-sm:gap-y-3">
              <div className="relative max-w-md w-full">
                <FaSearch className="absolute left-3 top-3.5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Tìm sản phẩm theo tên hoặc SKU..."
                  className="input input-bordered w-full pl-10 text-sm"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>

              <div className="flex items-center gap-x-2">
                <span className="text-xs font-semibold text-gray-500 uppercase flex items-center gap-x-1">
                  <FaSortAmountDown /> Lọc:
                </span>
                <select
                  className="select select-bordered select-sm text-sm"
                  value={stockFilter}
                  onChange={(e) => setStockFilter(e.target.value as any)}
                >
                  <option value="all">Tất cả sản phẩm</option>
                  <option value="ok">Còn hàng (&gt; 5)</option>
                  <option value="low">Sắp hết hàng (1-5)</option>
                  <option value="out">Đã hết hàng (0)</option>
                </select>
              </div>
            </div>

            {loading ? (
              <div className="flex justify-center items-center py-12">
                <span className="loading loading-spinner loading-lg text-blue-500"></span>
              </div>
            ) : filteredProducts.length > 0 ? (
              <div className="overflow-x-auto w-full">
                <table className="table table-md w-full">
                  <thead>
                    <tr className="bg-gray-50 text-gray-700">
                      <th>Sản phẩm</th>
                      <th>Nhà sản xuất</th>
                      <th>Giá vốn ($)</th>
                      <th>Giá bán (VND)</th>
                      <th className="text-center">Số lượng tồn</th>
                      <th>Trạng thái</th>
                      <th className="text-right">Điều chỉnh</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredProducts.map((prod) => (
                      <tr key={prod.id} className="hover">
                        <td>
                          <div className="flex items-center gap-x-3">
                            <Image
                              src={prod.mainImage ? `/${prod.mainImage}` : "/product_placeholder.jpg"}
                              alt={prod.title}
                              width={44}
                              height={44}
                              className="rounded object-cover"
                            />
                            <div>
                              <span className="font-bold text-gray-800 text-sm block max-w-xs truncate">
                                {prod.title}
                              </span>
                              <span className="text-xxs text-gray-400 font-semibold block">
                                SKU: {prod.sku || "Chưa có"} | ID: {prod.id}
                              </span>
                            </div>
                          </div>
                        </td>
                        <td className="font-medium text-gray-600">{prod.manufacturer}</td>
                        <td className="font-medium text-gray-700">
                          {prod.costPrice !== null ? `$${prod.costPrice}` : <span className="text-gray-400 italic text-xs">Chưa có</span>}
                        </td>
                        <td className="font-bold text-gray-800">{formatVND(prod.price)}</td>
                        <td className="text-center">
                          <span
                            className={`badge badge-md font-bold text-white ${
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
                        <td>
                          {prod.inStock === 0 ? (
                            <span className="text-red-500 font-semibold text-xs">Hết hàng</span>
                          ) : prod.inStock <= 5 ? (
                            <span className="text-amber-500 font-semibold text-xs">Sắp hết hàng</span>
                          ) : (
                            <span className="text-green-600 font-semibold text-xs">Còn hàng</span>
                          )}
                        </td>
                        <td className="text-right">
                          <button
                            onClick={() => setSelectedProduct(prod)}
                            className="btn btn-outline btn-primary btn-xs flex items-center gap-x-1 justify-end ml-auto"
                          >
                            <FaEdit /> Chỉnh số lượng
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="text-center py-12 text-gray-400">
                Không tìm thấy sản phẩm nào khớp bộ lọc.
              </div>
            )}
          </div>
        )}

        {/* Tab content 2 - Stock Logs */}
        {activeTab === "logs" && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex flex-col gap-y-4">
            <h2 className="text-lg font-bold text-gray-800">Lịch sử giao dịch & điều chỉnh kho</h2>

            {loading ? (
              <div className="flex justify-center items-center py-12">
                <span className="loading loading-spinner loading-lg text-blue-500"></span>
              </div>
            ) : logs.length > 0 ? (
              <div className="overflow-x-auto w-full">
                <table className="table table-md w-full">
                  <thead>
                    <tr className="bg-gray-50 text-gray-700">
                      <th>Sản phẩm</th>
                      <th>Loại thay đổi</th>
                      <th className="text-center">Thay đổi</th>
                      <th>Chứng từ tham chiếu</th>
                      <th>Thời gian</th>
                      <th>Ghi chú chi tiết</th>
                    </tr>
                  </thead>
                  <tbody>
                    {logs.map((log) => (
                      <tr key={log.id} className="hover text-sm">
                        <td>
                          {log.product ? (
                            <div className="flex items-center gap-x-2">
                              <Image
                                src={log.product.mainImage ? `/${log.product.mainImage}` : "/product_placeholder.jpg"}
                                alt={log.product.title}
                                width={32}
                                height={32}
                                className="rounded object-cover"
                              />
                              <div>
                                <span className="font-semibold text-gray-800 block max-w-xs truncate">
                                  {log.product.title}
                                </span>
                                <span className="text-xxs text-gray-400">SKU: {log.product.sku || "Chưa có"}</span>
                              </div>
                            </div>
                          ) : (
                            <span className="text-gray-400 italic">Sản phẩm đã bị xóa</span>
                          )}
                        </td>
                        <td>
                          <span
                            className={`badge badge-sm font-semibold text-white ${
                              log.type === "import"
                                ? "badge-success"
                                : log.type === "sale"
                                ? "badge-info"
                                : log.type === "adjustment"
                                ? "badge-warning"
                                : "badge-error"
                            }`}
                          >
                            {log.type === "import"
                              ? "Nhập hàng"
                              : log.type === "sale"
                              ? "Bán hàng"
                              : log.type === "adjustment"
                              ? "Điều chỉnh"
                              : "Trả hàng"}
                          </span>
                        </td>
                        <td className={`text-center font-bold ${log.quantity > 0 ? "text-green-600" : "text-red-500"}`}>
                          {log.quantity > 0 ? `+${log.quantity}` : log.quantity}
                        </td>
                        <td>
                          {log.reference ? (
                            <span className="font-mono text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">
                              {log.reference}
                            </span>
                          ) : (
                            <span className="text-gray-400 italic text-xs">-</span>
                          )}
                        </td>
                        <td>
                          {new Date(log.createdAt).toLocaleString("vi-VN", {
                            dateStyle: "short",
                            timeStyle: "short",
                          })}
                        </td>
                        <td className="max-w-xs truncate text-xs text-gray-500">{log.notes || "-"}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="text-center py-12 text-gray-400">
                Chưa ghi nhận biến động kho nào.
              </div>
            )}
          </div>
        )}
      </div>

      {/* Adjust Stock Modal */}
      {selectedProduct && (
        <div className="modal modal-open">
          <div className="modal-box max-w-md bg-white border border-gray-100 shadow-2xl p-6 rounded-2xl">
            <div className="flex justify-between items-center border-b pb-4">
              <h3 className="font-bold text-xl text-gray-800 flex items-center gap-x-2">
                <FaWarehouse className="text-blue-500" /> Điều chỉnh kho hàng
              </h3>
              <button
                onClick={() => setSelectedProduct(null)}
                className="btn btn-sm btn-circle btn-ghost"
              >
                <FaTimes />
              </button>
            </div>

            <form onSubmit={handleAdjustStock} className="flex flex-col gap-y-4 pt-4">
              {/* Product Info Summary */}
              <div className="flex items-center gap-x-3 bg-gray-50 p-3 rounded-xl border border-gray-200">
                <Image
                  src={selectedProduct.mainImage ? `/${selectedProduct.mainImage}` : "/product_placeholder.jpg"}
                  alt={selectedProduct.title}
                  width={48}
                  height={48}
                  className="rounded object-cover"
                />
                <div>
                  <span className="font-bold text-gray-800 text-sm block max-w-[250px] truncate">
                    {selectedProduct.title}
                  </span>
                  <span className="text-xs text-gray-500 font-semibold block">
                    Tồn hiện tại: <span className="font-bold text-blue-600">{selectedProduct.inStock}</span>
                  </span>
                </div>
              </div>

              {/* Adjustment quantity */}
              <div className="form-control w-full">
                <label className="label">
                  <span className="label-text font-semibold text-gray-700">
                    Số lượng thay đổi (dương là thêm, âm là bớt) *
                  </span>
                </label>
                <input
                  type="number"
                  placeholder="Ví dụ: +10 hoặc -5"
                  className="input input-bordered w-full font-bold text-center text-lg"
                  value={adjustQty}
                  onChange={(e) => setAdjustQty(parseInt(e.target.value) || 0)}
                  required
                />
                <span className="text-xxs text-gray-400 mt-1 block">
                  Tồn kho dự kiến sau sửa đổi:{" "}
                  <span className="font-bold text-blue-600">
                    {selectedProduct.inStock + adjustQty}
                  </span>
                </span>
              </div>

              {/* Note */}
              <div className="form-control w-full">
                <label className="label">
                  <span className="label-text font-semibold text-gray-700">Lý do điều chỉnh *</span>
                </label>
                <input
                  type="text"
                  placeholder="Ví dụ: Kiểm kho phát hiện dư, Hàng lỗi..."
                  className="input input-bordered w-full text-sm"
                  value={adjustNote}
                  onChange={(e) => setAdjustNote(e.target.value)}
                  required
                />
              </div>

              {/* Buttons */}
              <div className="flex justify-end gap-x-2 border-t pt-4 mt-2">
                <button
                  type="button"
                  onClick={() => setSelectedProduct(null)}
                  className="btn btn-ghost btn-sm"
                >
                  Hủy bỏ
                </button>
                <button
                  type="submit"
                  disabled={submittingAdjust}
                  className="btn btn-primary btn-sm text-white flex items-center gap-x-2"
                >
                  {submittingAdjust ? (
                    <span className="loading loading-spinner loading-xs"></span>
                  ) : (
                    <FaCheck />
                  )}
                  Xác nhận
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default InventoryPage;
