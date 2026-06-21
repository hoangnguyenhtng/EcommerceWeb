import {
  StockAvailabillity,
  SingleProductRating,
  ProductTabs,
  SingleProductDynamicFields,
  AddToWishlistBtn,
} from "@/components";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getProductBySlug, getProductImages } from "@/lib/getProducts";
import { FaSquareFacebook, FaSquareXTwitter, FaSquarePinterest } from "react-icons/fa6";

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

  const product = await getProductBySlug(productSlug);

  if (!product) {
    notFound();
  }

  const images = await getProductImages(product.id);

  return (
    <div className="bg-white dark:bg-gray-950 min-h-screen">
      <div className="section-container py-10">
        <div className="flex justify-center gap-x-16 max-lg:flex-col items-start gap-y-8">
          <div className="flex-shrink-0">
            <div className="rounded-2xl overflow-hidden bg-gray-50 dark:bg-gray-900 p-4">
              <Image
                src={product?.mainImage ? `/${product?.mainImage}` : "/product_placeholder.jpg"}
                width={500}
                height={500}
                alt={product.title}
                className="w-auto h-auto max-w-md"
              />
            </div>
            {images.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-4 justify-center">
                {images.map((imageItem: ImageItem) => (
                  <Image
                    key={imageItem.imageID}
                    src={`/${imageItem.image}`}
                    width={80}
                    height={80}
                    alt={product.title}
                    className="rounded-lg border border-gray-200 dark:border-gray-700 w-auto h-auto cursor-pointer hover:border-blue-500 transition-colors"
                  />
                ))}
              </div>
            )}
          </div>

          <div className="flex flex-col gap-y-5 text-gray-900 dark:text-gray-100 flex-1">
            <SingleProductRating rating={product?.rating} />
            <h1 className="text-3xl font-bold">{product?.title}</h1>
            <p className="text-3xl font-extrabold text-blue-600 dark:text-blue-400">
              ${product?.price}
            </p>
            <StockAvailabillity stock={product.inStock} inStock={product?.inStock} />
            <SingleProductDynamicFields product={product} />
            <div className="flex flex-col gap-y-3">
              <AddToWishlistBtn product={product} slug={productSlug} />
              <div className="flex gap-x-2 items-center text-lg">
                <span className="text-gray-500">Chia sẻ:</span>
                <div className="flex items-center gap-x-2 text-2xl text-gray-400 hover:text-blue-600">
                  <FaSquareFacebook className="cursor-pointer" />
                  <FaSquareXTwitter className="cursor-pointer" />
                  <FaSquarePinterest className="cursor-pointer" />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="py-16">
          <ProductTabs product={product} />
        </div>
      </div>
    </div>
  );
};

export default SingleProductPage;
