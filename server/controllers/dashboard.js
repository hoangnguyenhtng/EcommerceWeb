const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

async function getDashboardStats(request, response) {
  try {
    const totalOrders = await prisma.customer_order.count();

    // Total revenue from non-cancelled orders
    const orders = await prisma.customer_order.findMany({
      where: {
        NOT: { status: "cancelled" },
      },
      select: { total: true },
    });
    const totalRevenue = orders.reduce((sum, order) => sum + (order.total || 0), 0);

    const totalProducts = await prisma.product.count();
    const totalUsers = await prisma.user.count();

    // Count products with low stock (inStock <= 5)
    const lowStockCount = await prisma.product.count({
      where: { inStock: { lte: 5 } },
    });

    // Total units across all products in stock
    const stockAggregate = await prisma.product.aggregate({
      _sum: { inStock: true },
    });
    const totalStock = stockAggregate._sum.inStock || 0;

    // Total categories
    const totalCategories = await prisma.category.count();

    return response.json({
      totalOrders,
      totalRevenue,
      totalProducts,
      totalUsers,
      lowStockCount,
      totalStock,
      totalCategories,
    });
  } catch (error) {
    console.error("Error fetching dashboard stats:", error);
    return response.status(500).json({ error: "Error fetching dashboard stats" });
  }
}

async function getRevenueChartData(request, response) {
  try {
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    const orders = await prisma.customer_order.findMany({
      where: {
        dateTime: { gte: thirtyDaysAgo },
        NOT: { status: "cancelled" },
      },
      select: { dateTime: true, total: true },
      orderBy: { dateTime: "asc" },
    });

    // Initialize last 30 days with 0
    const dailyMap = {};
    for (let i = 29; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const dateStr = d.toISOString().slice(0, 10);
      dailyMap[dateStr] = 0;
    }

    orders.forEach((order) => {
      if (order.dateTime) {
        const dateStr = new Date(order.dateTime).toISOString().slice(0, 10);
        if (dailyMap[dateStr] !== undefined) {
          dailyMap[dateStr] += order.total || 0;
        }
      }
    });

    const categories = Object.keys(dailyMap).sort();
    const data = categories.map((cat) => parseFloat(dailyMap[cat].toFixed(2)));

    // Format dates to DD/MM
    const formattedCategories = categories.map((c) => {
      const parts = c.split("-");
      return `${parts[2]}/${parts[1]}`;
    });

    return response.json({ categories: formattedCategories, data });
  } catch (error) {
    console.error("Error fetching revenue chart data:", error);
    return response.status(500).json({ error: "Error fetching revenue chart data" });
  }
}

async function getTopSellingProducts(request, response) {
  try {
    const sales = await prisma.customer_order_product.groupBy({
      by: ["productId"],
      _sum: { quantity: true },
      orderBy: { _sum: { quantity: "desc" } },
      take: 8,
    });

    const topProducts = [];
    for (const sale of sales) {
      const product = await prisma.product.findUnique({
        where: { id: sale.productId },
        select: {
          id: true,
          title: true,
          price: true,
          mainImage: true,
          manufacturer: true,
          inStock: true,
        },
      });
      if (product) {
        topProducts.push({ ...product, salesCount: sale._sum.quantity || 0 });
      }
    }

    // Fallback if no sales yet
    if (topProducts.length === 0) {
      const ratingProducts = await prisma.product.findMany({
        orderBy: { rating: "desc" },
        take: 8,
        select: {
          id: true,
          title: true,
          price: true,
          mainImage: true,
          manufacturer: true,
          inStock: true,
        },
      });
      return response.json(ratingProducts.map((p) => ({ ...p, salesCount: 0 })));
    }

    return response.json(topProducts);
  } catch (error) {
    console.error("Error fetching top selling products:", error);
    return response.status(500).json({ error: "Error fetching top selling products" });
  }
}

async function getLowStockProducts(request, response) {
  try {
    const products = await prisma.product.findMany({
      where: { inStock: { lte: 5 } },
      include: { category: { select: { name: true } } },
      orderBy: { inStock: "asc" },
      take: 10,
    });
    return response.json(products);
  } catch (error) {
    console.error("Error fetching low stock products:", error);
    return response.status(500).json({ error: "Error fetching low stock products" });
  }
}

async function getRecentOrders(request, response) {
  try {
    const orders = await prisma.customer_order.findMany({
      orderBy: { dateTime: "desc" },
      take: 8,
    });
    return response.json(orders);
  } catch (error) {
    console.error("Error fetching recent orders:", error);
    return response.status(500).json({ error: "Error fetching recent orders" });
  }
}

module.exports = {
  getDashboardStats,
  getRevenueChartData,
  getTopSellingProducts,
  getLowStockProducts,
  getRecentOrders,
};
