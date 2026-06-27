"use client";

import React, { use, useEffect, useState } from "react";
import { DashboardSidebar } from "@/components";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { FaArrowLeft, FaCheck, FaTimes, FaCalendarAlt, FaTruck, FaFileInvoiceDollar, FaUser } from "react-icons/fa";
import Link from "next/link";
import Image from "next/image";
import { useSession } from "next-auth/react";

interface StockImportDetailsProps {
  params: Promise<{ id: string }>;
}

interface Product {
  id: string;
  title: string;
  mainImage: string;
  sku: string | null;
  price: number;
}

interface ImportItem {
  id: string;
  productId: string;
  product: Product;
  quantity: number;
  costPrice: number;
}

interface Supplier {
  name: string;
  phone: string | null;
  email: string | null;
  address: string | null;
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
  items: ImportItem[];
}

const StockImportDetailsPage = ({ params }: StockImportDetailsProps) => {
  const { id } = use(params);
  const router = useRouter();
  const { data: session } = useSession();
  const [stockImport, setStockImport] = useState<StockImport | null>(null);
  const [loading, setLoading] = useState(true);
  const [actioning, setActioning] = useState(false);

  const fetchImportDetails = async () => {
    try {
      const res = await fetch(`/api/admin/stock-imports/${id}`);
      if (res.ok) {
        setStockImport(await res.json());
      } else {
        toast.error("Không tìm thấy phiếu nhập hàng");
        router.push("/admin/stock-imports");
      }
    } catch (e) {
      toast.error("Có lỗi xảy ra khi tải chi tiết phiếu");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchImportDetails();
  }, [id, router]);

  const handleComplete = async () => {
    if (!stockImport) return;
    if (!confirm("Bạn có chắc chắn muốn xác nhận nhập kho cho phiếu này? Hành động này sẽ tăng số lượng sản phẩm trong kho và ghi nhận lịch sử tồn kho.")) return;

    setActioning(true);
    try {
      const email = session?.user?.email || "Admin";
      const res = await fetch(`/api/admin/stock-imports/${id}/complete`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ importedBy: email }),
      });

      if (res.ok) {
        toast.success("Phiếu nhập đã được hoàn thành. Kho hàng đã cập nhật!");
        fetchImportDetails();
      } else {
        const err = await res.json();
        toast.error(err.error || "Không thể xác nhận phiếu");
      }
    } catch (e) {
      toast.error("Lỗi kết nối");
    } finally {
      setActioning(false);
    }
  };

  const handleCancel = async () => {
    if (!stockImport) return;
    if (!confirm("Bạn có chắc chắn muốn hủy phiếu nhập hàng này?")) return;

    setActioning(true);
    try {
      const res = await fetch(`/api/admin/stock-imports/${id}/cancel`, {
        method: "POST",
      });

      if (res.ok) {
        toast.success("Đã hủy phiếu nhập hàng thành công");
        fetchImportDetails();
      } else {
        const err = await res.json();
        toast.error(err.error || "Không thể hủy phiếu");
      }
    } catch (e) {
      toast.error("Lỗi kết nối");
    } finally {
      setActioning(false);
    }
  };

  const formatVND = (amount: number) => {
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
    }).format(amount * 25000);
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

  if (!stockImport) return null;

  return (
    <div className="bg-gray-50 flex justify-start max-w-screen-2xl mx-auto max-xl:flex-col min-h-screen">
      <DashboardSidebar />
      <div className="flex-1 flex flex-col p-6 gap-y-6 max-xl:px-4">
        {/* Header Block */}
        <div className="flex justify-between items-center w-full max-sm:flex-col max-sm:items-start max-sm:gap-y-4">
          <div className="flex items-center gap-x-4">
            <Link href="/admin/stock-imports">
              <button className="btn btn-circle btn-outline btn-sm">
                <FaArrowLeft />
              </button>
            </Link>
            <div>
              <h1 className="text-3xl font-bold text-gray-800">Phiếu {stockImport.code}</h1>
              <p className="text-sm text-gray-500 mt-1">Chi tiết và phê duyệt nhập kho</p>
            </div>
          </div>

          {/* Action buttons if Pending */}
          {stockImport.status === "pending" && (
            <div className="flex gap-x-2">
              <button
                onClick={handleCancel}
                disabled={actioning}
                className="btn btn-error btn-outline flex items-center gap-x-2"
              >
                <FaTimes /> Hủy phiếu
              </button>
              <button
                onClick={handleComplete}
                disabled={actioning}
                className="btn btn-success text-white flex items-center gap-x-2"
              >
                <FaCheck /> Xác nhận nhập kho
              </button>
            </div>
          )}
        </div>

        {/* Details grid */}
        <div className="grid grid-cols-3 gap-6 max-xl:grid-cols-1">
          {/* Items table (Col span 2) */}
          <div className="col-span-2 bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex flex-col gap-y-4 max-xl:col-span-1">
            <h2 className="text-lg font-bold text-gray-800">Chi tiết các mặt hàng</h2>
            
            <div className="overflow-x-auto w-full">
              <table className="table table-md w-full">
                <thead>
                  <tr className="bg-gray-50 text-gray-700">
                    <th>Sản phẩm</th>
                    <th className="text-center">Số lượng</th>
                    <th className="text-right">Giá nhập ($)</th>
                    <th className="text-right">Thành tiền (VND)</th>
                  </tr>
                </thead>
                <tbody>
                  {stockImport.items.map((item) => (
                    <tr key={item.id} className="hover">
                      <td>
                        <div className="flex items-center gap-x-3">
                          <Image
                            src={item.product?.mainImage ? `/${item.product.mainImage}` : "/product_placeholder.jpg"}
                            alt={item.product?.title || "Sản phẩm"}
                            width={40}
                            height={40}
                            className="rounded object-cover"
                          />
                          <div>
                            <span className="font-semibold text-gray-800 truncate w-48 block">
                              {item.product?.title || "Không có tên"}
                            </span>
                            <span className="text-xxs text-gray-400 font-normal">
                              SKU: {item.product?.sku || "Chưa có"}
                            </span>
                          </div>
                        </div>
                      </td>
                      <td className="text-center font-bold text-gray-700">{item.quantity}</td>
                      <td className="text-right font-medium">${item.costPrice}</td>
                      <td className="text-right font-bold text-gray-800">
                        {formatVND(item.quantity * item.costPrice)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Note block */}
            {stockImport.notes && (
              <div className="bg-gray-50 p-4 rounded-xl border border-gray-100 mt-4">
                <span className="text-xs font-semibold text-gray-500 uppercase block mb-1">Ghi chú phiếu nhập</span>
                <p className="text-sm text-gray-700 whitespace-pre-wrap">{stockImport.notes}</p>
              </div>
            )}
          </div>

          {/* Metadata Card (Col span 1) */}
          <div className="flex flex-col gap-y-6">
            {/* Status Summary */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex flex-col gap-y-4">
              <h2 className="text-lg font-bold text-gray-800">Thông tin chung</h2>

              <div className="flex justify-between items-center py-2 border-b">
                <span className="text-gray-500 text-sm">Trạng thái:</span>
                <span
                  className={`badge font-semibold text-white ${
                    stockImport.status === "completed"
                      ? "badge-success"
                      : stockImport.status === "pending"
                      ? "badge-warning"
                      : "badge-error"
                  }`}
                >
                  {stockImport.status === "completed"
                    ? "Đã nhập kho"
                    : stockImport.status === "pending"
                    ? "Chờ duyệt"
                    : "Đã hủy"}
                </span>
              </div>

              <div className="flex justify-between items-center py-2 border-b">
                <span className="text-gray-500 text-sm">Ngày tạo:</span>
                <span className="font-medium text-gray-800 text-sm flex items-center gap-x-1.5">
                  <FaCalendarAlt className="text-gray-400" />
                  {new Date(stockImport.createdAt).toLocaleDateString("vi-VN")}
                </span>
              </div>

              {stockImport.importedAt && (
                <>
                  <div className="flex justify-between items-center py-2 border-b">
                    <span className="text-gray-500 text-sm">Ngày nhập thực tế:</span>
                    <span className="font-semibold text-gray-800 text-sm flex items-center gap-x-1.5">
                      <FaCalendarAlt className="text-blue-500" />
                      {new Date(stockImport.importedAt).toLocaleDateString("vi-VN")}
                    </span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b">
                    <span className="text-gray-500 text-sm">Người nhập kho:</span>
                    <span className="font-semibold text-gray-800 text-sm flex items-center gap-x-1.5">
                      <FaUser className="text-blue-500" />
                      {stockImport.importedBy}
                    </span>
                  </div>
                </>
              )}

              <div className="flex justify-between items-center py-2 pt-4">
                <span className="text-gray-800 font-bold text-base">Tổng giá trị phiếu:</span>
                <span className="text-xl font-extrabold text-blue-600">
                  {formatVND(stockImport.totalCost)}
                </span>
              </div>
            </div>

            {/* Supplier Card */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex flex-col gap-y-4">
              <h2 className="text-lg font-bold text-gray-800 flex items-center gap-x-2">
                <FaTruck className="text-blue-500" /> Đối tác cung cấp
              </h2>
              {stockImport.supplier ? (
                <div className="flex flex-col gap-y-2 text-sm">
                  <div className="font-bold text-gray-800 text-base">{stockImport.supplier.name}</div>
                  {stockImport.supplier.phone && (
                    <div className="text-gray-600">SĐT: {stockImport.supplier.phone}</div>
                  )}
                  {stockImport.supplier.email && (
                    <div className="text-gray-600">Email: {stockImport.supplier.email}</div>
                  )}
                  {stockImport.supplier.address && (
                    <div className="text-gray-600 text-xs mt-1 bg-gray-50 p-2 rounded border">
                      {stockImport.supplier.address}
                    </div>
                  )}
                </div>
              ) : (
                <div className="text-gray-400 italic text-sm">
                  Nhà cung cấp vãng lai / Không liên kết thông tin
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StockImportDetailsPage;
