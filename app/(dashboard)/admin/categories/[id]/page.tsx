"use client";

import React, { use, useEffect, useState } from "react";
import { DashboardSidebar } from "@/components";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { FaArrowLeft, FaSave, FaTrash } from "react-icons/fa";
import Link from "next/link";
import { formatCategoryName } from "../../../../../utils/categoryFormating";

interface EditCategoryProps {
  params: Promise<{ id: string }>;
}

interface Category {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  image: string | null;
  parentId: string | null;
}

const DashboardSingleCategory = ({ params }: EditCategoryProps) => {
  const { id } = use(params);
  const router = useRouter();
  
  const [categories, setCategories] = useState<Category[]>([]);
  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [parentId, setParentId] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Load all categories for parent selection
        const catsRes = await fetch("/api/admin/categories");
        if (catsRes.ok) {
          const list = await catsRes.json();
          // Filter out current category to avoid picking itself as parent
          setCategories(list.filter((c: any) => c.id !== id));
        }

        // Load current category details
        const catRes = await fetch(`/api/admin/categories/${id}`);
        if (catRes.ok) {
          const data = await catRes.json();
          setName(data.name || "");
          setSlug(data.slug || "");
          setParentId(data.parentId || "");
          setDescription(data.description || "");
          setImage(data.image || "");
        } else {
          toast.error("Không tìm thấy danh mục");
          router.push("/admin/categories");
        }
      } catch (e) {
        toast.error("Có lỗi xảy ra khi tải thông tin");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id, router]);

  // Simple slugify for auto generation
  const slugify = (text: string) => {
    return text
      .toString()
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d")
      .replace(/Đ/g, "d")
      .replace(/[^a-z0-9 -]/g, "")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-")
      .trim();
  };

  const handleNameChange = (val: string) => {
    setName(val);
    setSlug(slugify(val));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      toast.error("Vui lòng nhập tên danh mục");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch(`/api/admin/categories/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim().toLowerCase().replace(/\s+/g, "-"),
          slug: slug.trim() || slugify(name),
          parentId: parentId || null,
          description: description || null,
          image: image || null,
        }),
      });

      if (res.ok) {
        toast.success("Cập nhật danh mục thành công");
        router.push("/admin/categories");
      } else {
        const err = await res.json();
        toast.error(err.error || "Có lỗi xảy ra khi cập nhật danh mục");
      }
    } catch (e) {
      toast.error("Lỗi kết nối");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async () => {
    if (!confirm(`Bạn có chắc chắn muốn xóa danh mục "${formatCategoryName(name)}"?`)) return;
    
    try {
      const res = await fetch(`/api/admin/categories/${id}`, {
        method: "DELETE",
      });

      if (res.ok) {
        toast.success("Xóa danh mục thành công");
        router.push("/admin/categories");
      } else {
        const err = await res.json();
        toast.error(err.error || "Không thể xóa danh mục này");
      }
    } catch (e) {
      toast.error("Lỗi kết nối");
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
            <Link href="/admin/categories">
              <button className="btn btn-circle btn-outline btn-sm">
                <FaArrowLeft />
              </button>
            </Link>
            <div>
              <h1 className="text-3xl font-bold text-gray-800">Chi tiết danh mục</h1>
              <p className="text-sm text-gray-500 mt-1">Chỉnh sửa thông tin phân loại sản phẩm</p>
            </div>
          </div>
          <button
            onClick={handleDelete}
            className="btn btn-error btn-outline btn-sm flex items-center gap-x-1"
          >
            <FaTrash /> Xóa danh mục
          </button>
        </div>

        {/* Form Card */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 max-w-2xl w-full">
          <form onSubmit={handleSubmit} className="flex flex-col gap-y-6">
            <div className="form-control w-full">
              <label className="label">
                <span className="label-text font-semibold text-gray-700">Tên danh mục *</span>
              </label>
              <input
                type="text"
                placeholder="Ví dụ: Điện thoại di động"
                className="input input-bordered w-full"
                value={name}
                onChange={(e) => handleNameChange(e.target.value)}
                required
              />
            </div>

            <div className="form-control w-full">
              <label className="label">
                <span className="label-text font-semibold text-gray-700">Đường dẫn thân thiện (Slug) *</span>
              </label>
              <input
                type="text"
                placeholder="dien-thoai-di-dong"
                className="input input-bordered w-full font-mono text-sm"
                value={slug}
                onChange={(e) => setSlug(slugify(e.target.value))}
                required
              />
            </div>

            <div className="form-control w-full">
              <label className="label">
                <span className="label-text font-semibold text-gray-700">Danh mục cha</span>
              </label>
              <select
                className="select select-bordered w-full text-sm"
                value={parentId}
                onChange={(e) => setParentId(e.target.value)}
              >
                <option value="">-- Không có (Danh mục cấp cao nhất) --</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {formatCategoryName(cat.name)}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-control w-full">
              <label className="label">
                <span className="label-text font-semibold text-gray-700">Đường dẫn hình ảnh đại diện</span>
              </label>
              <input
                type="text"
                placeholder="Ví dụ: category-banner.webp"
                className="input input-bordered w-full"
                value={image}
                onChange={(e) => setImage(e.target.value)}
              />
            </div>

            <div className="form-control w-full">
              <label className="label">
                <span className="label-text font-semibold text-gray-700">Mô tả ngắn danh mục</span>
              </label>
              <textarea
                placeholder="Nhập mô tả danh mục..."
                className="textarea textarea-bordered h-28 text-sm"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              ></textarea>
            </div>

            {/* Buttons */}
            <div className="flex justify-end gap-x-3 border-t pt-6 mt-4">
              <Link href="/admin/categories">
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

export default DashboardSingleCategory;
