"use client";

import React, { useEffect, useState } from "react";
import { DashboardSidebar } from "@/components";
import Link from "next/link";
import { formatCategoryName } from "../../../../utils/categoryFormating";
import { FaPlus, FaFolder, FaTags, FaEdit, FaTrash, FaExternalLinkAlt } from "react-icons/fa";
import toast from "react-hot-toast";

interface Category {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  image: string | null;
  parentId: string | null;
  parentName: string | null;
  productCount: number;
}

const DashboardCategory = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchCategories = async () => {
    try {
      const res = await fetch("/api/admin/categories");
      if (res.ok) {
        setCategories(await res.json());
      }
    } catch (e) {
      toast.error("Không thể tải danh sách danh mục");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleDelete = async (id: string, name: string) => {
    if (!confirm(`Bạn có chắc muốn xóa danh mục "${formatCategoryName(name)}"?`)) return;
    try {
      const res = await fetch(`/api/admin/categories/${id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        toast.success("Xóa danh mục thành công");
        fetchCategories();
      } else {
        const err = await res.json();
        toast.error(err.error || "Không thể xóa danh mục");
      }
    } catch (e) {
      toast.error("Lỗi kết nối");
    }
  };

  return (
    <div className="bg-gray-50 flex justify-start max-w-screen-2xl mx-auto max-xl:flex-col min-h-screen">
      <DashboardSidebar />
      <div className="flex-1 flex flex-col p-6 gap-y-6 max-xl:px-4">
        {/* Title block */}
        <div className="flex justify-between items-center max-sm:flex-col max-sm:items-start max-sm:gap-y-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">Danh mục sản phẩm</h1>
            <p className="text-sm text-gray-500 mt-1">
              Phân loại sản phẩm theo nhóm, danh mục đa cấp (cha-con)
            </p>
          </div>
          <Link href="/admin/categories/new">
            <button className="btn btn-primary flex items-center gap-x-2 text-white">
              <FaPlus /> Thêm danh mục
            </button>
          </Link>
        </div>

        {/* Content Card */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex flex-col gap-y-4">
          {loading ? (
            <div className="flex justify-center items-center py-12">
              <span className="loading loading-spinner loading-lg text-blue-500"></span>
            </div>
          ) : categories.length > 0 ? (
            <div className="overflow-x-auto w-full">
              <table className="table table-md w-full">
                <thead>
                  <tr className="bg-gray-50 text-gray-700">
                    <th>Danh mục</th>
                    <th>Slug URL</th>
                    <th>Danh mục cha</th>
                    <th>Số sản phẩm</th>
                    <th>Mô tả</th>
                    <th className="text-right">Hành động</th>
                  </tr>
                </thead>
                <tbody>
                  {categories.map((cat) => (
                    <tr key={cat.id} className="hover">
                      <td>
                        <div className="flex items-center gap-x-2.5">
                          {cat.parentId ? (
                            <FaTags className="text-blue-400 text-sm" />
                          ) : (
                            <FaFolder className="text-blue-500 text-lg" />
                          )}
                          <div>
                            <span className="font-bold text-gray-800 text-sm block">
                              {formatCategoryName(cat.name)}
                            </span>
                            <span className="text-xxs text-gray-400 font-normal">ID: {cat.id}</span>
                          </div>
                        </div>
                      </td>
                      <td>
                        <span className="font-mono text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded">
                          {cat.slug}
                        </span>
                      </td>
                      <td>
                        {cat.parentName ? (
                          <span className="badge badge-info text-white badge-sm font-semibold">
                            {formatCategoryName(cat.parentName)}
                          </span>
                        ) : (
                          <span className="text-gray-400 text-xs italic">Không có (Danh mục gốc)</span>
                        )}
                      </td>
                      <td className="font-semibold text-gray-800 text-center">
                        <span className="badge badge-ghost font-bold text-sm px-2.5 py-1">
                          {cat.productCount}
                        </span>
                      </td>
                      <td className="max-w-xs truncate text-xs text-gray-500">
                        {cat.description || "-"}
                      </td>
                      <td className="text-right">
                        <div className="flex justify-end gap-x-2">
                          <Link href={`/admin/categories/${cat.id}`}>
                            <button className="btn btn-outline btn-info btn-xs flex items-center gap-x-1">
                              <FaEdit /> Sửa
                            </button>
                          </Link>
                          <button
                            onClick={() => handleDelete(cat.id, cat.name)}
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
              Chưa có danh mục nào được tạo.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DashboardCategory;
