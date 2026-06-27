import { NextRequest, NextResponse } from "next/server";
import prisma from "@/utils/db";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ productId: string }> }
) {
  try {
    const { productId } = await params;

    // Get the current product to find its category
    const currentProduct = await prisma.product.findUnique({
      where: { id: productId },
      select: { categoryId: true, id: true },
    });

    if (!currentProduct || !currentProduct.categoryId) {
      // Fallback: return top-rated products if no category
      const fallback = await prisma.product.findMany({
        where: { id: { not: productId }, inStock: { gte: 1 } },
        orderBy: { rating: "desc" },
        take: 6,
        include: { category: { select: { name: true } } },
      });
      return NextResponse.json(fallback);
    }

    // Get related products from same category, excluding current product
    const related = await prisma.product.findMany({
      where: {
        categoryId: currentProduct.categoryId,
        id: { not: productId },
      },
      orderBy: { rating: "desc" },
      take: 6,
      include: { category: { select: { name: true } } },
    });

    // If less than 3 related products, fill with top-rated from other categories
    if (related.length < 3) {
      const extra = await prisma.product.findMany({
        where: {
          categoryId: { not: currentProduct.categoryId },
          id: { not: productId },
          inStock: { gte: 1 },
        },
        orderBy: { rating: "desc" },
        take: 6 - related.length,
        include: { category: { select: { name: true } } },
      });
      return NextResponse.json([...related, ...extra]);
    }

    return NextResponse.json(related);
  } catch (error) {
    console.error("Error fetching related products:", error);
    return NextResponse.json({ error: "Failed to fetch related products" }, { status: 500 });
  }
}
