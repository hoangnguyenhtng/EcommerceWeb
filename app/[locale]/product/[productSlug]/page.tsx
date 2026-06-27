import {
  StockAvailabillity,
  SingleProductRating,
  ProductTabs,
  SingleProductDynamicFields,
  AddToWishlistBtn,
  RelatedProducts,
} from "@/components";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getProductBySlug, getProductImages } from "@/lib/getProducts";
import { FaSquareFacebook, FaSquareXTwitter, FaSquarePinterest } from "react-icons/fa6";
import { getTranslations } from "next-intl/server";

interface ImageItem {
  imageID: string;
  productID: string;
  image: string;
}

const SingleProductPage = async ({
  params,
}: {
  params: Promise<{ locale: string; productSlug: string }>;
}) => {
  const { productSlug } = await params;
  const t = await getTranslations("product");

  const product = await getProductBySlug(productSlug);

  if (!product) {
    notFound();
  }

  const images = await getProductImages(product.id);

  return (
    <div className="bg-white dark:bg-gray-950 min-h-screen">
      <div className="section-container py-10">
        {/* Product Hero Section */}
        <div className="flex justify-center gap-x-16 max-lg:flex-col items-start gap-y-8">
          {/* Product Images */}
          <div className="flex-shrink-0 w-full max-w-lg mx-auto lg:mx-0">
            <div className="rounded-2xl overflow-hidden bg-gray-50 dark:bg-gray-900 p-6 border border-gray-100 dark:border-gray-800">
              <Image
                src={product?.mainImage ? `/${product?.mainImage}` : "/product_placeholder.jpg"}
                width={500}
                height={500}
                alt={product.title}
                priority
                className="w-auto h-auto max-w-full mx-auto object-contain"
                style={{ maxHeight: "420px" }}
              />
            </div>
            {images.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-4 justify-center">
                {images.map((imageItem: ImageItem) => (
                  <div
                    key={imageItem.imageID}
                    className="rounded-xl border-2 border-gray-200 dark:border-gray-700 hover:border-blue-500 transition-colors overflow-hidden cursor-pointer"
                  >
                    <Image
                      src={`/${imageItem.image}`}
                      width={80}
                      height={80}
                      alt={product.title}
                      className="w-20 h-20 object-contain bg-gray-50 dark:bg-gray-900 p-1"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="flex flex-col gap-y-5 text-gray-900 dark:text-gray-100 flex-1">
            <SingleProductRating rating={product?.rating} />
            <h1 className="text-3xl font-bold leading-tight">{product?.title}</h1>
            <div className="flex items-baseline gap-3">
              <p className="text-4xl font-extrabold text-blue-600 dark:text-blue-400">
                ${product?.price}
              </p>
              {product.inStock > 0 && product.inStock <= 5 && (
                <span className="text-sm text-orange-500 font-semibold animate-pulse">
                  Chỉ còn {product.inStock} sản phẩm!
                </span>
              )}
            </div>

            <StockAvailabillity stock={product.inStock} inStock={product?.inStock} />

            {/* Product quick specs */}
            <div className="flex flex-wrap gap-2">
              {product?.manufacturer && (
                <span className="px-3 py-1 bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300 text-xs font-semibold rounded-full border border-blue-100 dark:border-blue-800">
                  {product.manufacturer}
                </span>
              )}
              {product?.category?.name && (
                <span className="px-3 py-1 bg-purple-50 dark:bg-purple-950/40 text-purple-700 dark:text-purple-300 text-xs font-semibold rounded-full border border-purple-100 dark:border-purple-800">
                  {product.category.name}
                </span>
              )}
            </div>

            <SingleProductDynamicFields product={product} />

            <div className="flex flex-col gap-y-3 pt-2">
              <AddToWishlistBtn product={product} slug={productSlug} />
              <div className="flex gap-x-2 items-center text-lg pt-2 border-t border-gray-100 dark:border-gray-800">
                <span className="text-sm text-gray-500">{t("share")}:</span>
                <div className="flex items-center gap-x-2 text-2xl text-gray-400">
                  <FaSquareFacebook className="cursor-pointer hover:text-blue-600 transition-colors" />
                  <FaSquareXTwitter className="cursor-pointer hover:text-gray-900 dark:hover:text-white transition-colors" />
                  <FaSquarePinterest className="cursor-pointer hover:text-red-600 transition-colors" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Product Tabs */}
        <div className="py-12">
          <ProductTabs product={product} />
        </div>

        {/* Related Products */}
        <RelatedProducts
          productId={product.id}
          categoryName={product?.category?.name}
        />
      </div>
    </div>
  );
};

export default SingleProductPage;
