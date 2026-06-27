"use client";

import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { FaPlus, FaEye, FaMagnifyingGlass, FaBoxesStacked } from "react-icons/fa6";

const DashboardProductTable = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch("/api/admin/products", { cache: "no-store" })
      .then((res) => {
        if (!res.ok) throw new Error("Không tải được danh sách sản phẩm");
        return res.json();
      })
      .then((data) => {
        setProducts(Array.isArray(data) ? data : []);
      })
      .catch((err) => {
        setError(err.message || "Lỗi tải sản phẩm");
      })
      .finally(() => setLoading(false));
  }, []);

  const filtered = products.filter((p) => {
    const q = search.toLowerCase();
    return (
      p.title?.toLowerCase().includes(q) ||
      p.manufacturer?.toLowerCase().includes(q)
    );
  });

  const totalInStock = products.reduce((sum, p) => sum + (p.inStock || 0), 0);
  const outOfStockCount = products.filter((p) => !p.inStock || p.inStock <= 0).length;

  return (
    <div className="flex-1 p-6 max-xl:px-4">
      <div className="flex justify-between items-center mb-6 max-sm:flex-col max-sm:gap-y-3">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Quản lý sản phẩm</h1>
          <p className="text-sm text-gray-500 mt-0.5">
            {products.length} sản phẩm · Tổng tồn kho:{" "}
            <span className="font-semibold text-green-600">
              {totalInStock.toLocaleString("vi-VN")}
            </span>{" "}
            · Hết hàng:{" "}
            <span className="font-semibold text-red-500">{outOfStockCount}</span>
          </p>
        </div>
        <Link href="/admin/products/new">
          <button className="btn btn-primary flex items-center gap-2 text-white text-sm">
            <FaPlus />
            Thêm sản phẩm
          </button>
        </Link>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-3 rounded-lg mb-4">
          {error}
        </div>
      )}

      {/* Search */}
      <div className="relative mb-4">
        <FaMagnifyingGlass className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
        <input
          type="text"
          placeholder="Tìm kiếm sản phẩm theo tên hoặc hãng..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-9 pr-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none bg-white w-full max-w-md"
        />
      </div>

      {loading ? (
        <div className="flex justify-center items-center py-20">
          <span className="loading loading-spinner loading-lg text-blue-500" />
        </div>
      ) : (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto h-[70vh]">
            <table className="table table-md w-full">
              <thead className="bg-gray-50 sticky top-0 z-10">
                <tr className="text-xs text-gray-500 uppercase tracking-wide">
                  <th>Sản phẩm</th>
                  <th>Danh mục</th>
                  <th>Tình trạng kho</th>
                  <th>Số lượng tồn</th>
                  <th>Giá bán</th>
                  <th className="text-right">Hành động</th>
                </tr>
              </thead>
              <tbody>
                {filtered.length > 0 ? (
                  filtered.map((product) => {
                    const isOut = !product?.inStock || product.inStock <= 0;
                    const isLow = product.inStock > 0 && product.inStock <= 5;
                    return (
                      <tr key={product?.id} className="hover border-b border-gray-50">
                        <td>
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0">
                              <Image
                                width={40}
                                height={40}
                                src={
                                  product?.mainImage
                                    ? `/${product.mainImage}`
                                    : "/product_placeholder.jpg"
                                }
                                alt={product?.title}
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <div>
                              <p className="font-semibold text-gray-800 text-sm line-clamp-1">
                                {product?.title}
                              </p>
                              <p className="text-xs text-gray-400">{product?.manufacturer}</p>
                            </div>
                          </div>
                        </td>
                        <td>
                          <span className="text-xs text-gray-500 bg-gray-100 px-2 py-0.5 rounded">
                            {product?.category?.name || "Chưa phân loại"}
                          </span>
                        </td>
                        <td>
                          {isOut ? (
                            <span className="badge badge-error badge-sm text-white font-semibold">
                              Hết hàng
                            </span>
                          ) : isLow ? (
                            <span className="badge badge-warning badge-sm text-white font-semibold">
                              Sắp hết
                            </span>
                          ) : (
                            <span className="badge badge-success badge-sm text-white font-semibold">
                              Còn hàng
                            </span>
                          )}
                        </td>
                        <td>
                          <div className="flex items-center gap-1">
                            <FaBoxesStacked
                              className={`text-xs ${
                                isOut
                                  ? "text-red-400"
                                  : isLow
                                  ? "text-orange-400"
                                  : "text-green-400"
                              }`}
                            />
                            <span
                              className={`font-bold text-sm ${
                                isOut
                                  ? "text-red-600"
                                  : isLow
                                  ? "text-orange-600"
                                  : "text-gray-800"
                              }`}
                            >
                              {product?.inStock || 0}
                            </span>
                          </div>
                        </td>
                        <td className="font-bold text-gray-800 text-sm">
                          ${Number(product?.price).toFixed(2)}
                        </td>
                        <td className="text-right">
                          <Link
                            href={`/admin/products/${product.id}`}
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
                    <td colSpan={6} className="text-center py-12 text-gray-400 text-sm">
                      {search
                        ? "Không tìm thấy sản phẩm phù hợp"
                        : "Chưa có sản phẩm nào"}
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

export default DashboardProductTable;
