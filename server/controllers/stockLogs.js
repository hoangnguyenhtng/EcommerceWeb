const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

async function getAllStockLogs(request, response) {
  try {
    const logs = await prisma.stockLog.findMany({
      include: {
        product: {
          select: { title: true, mainImage: true, sku: true }
        }
      },
      orderBy: { createdAt: "desc" }
    });
    return response.json(logs);
  } catch (error) {
    console.error("Error fetching stock logs:", error);
    return response.status(500).json({ error: "Error fetching stock logs" });
  }
}

async function getStockLogsByProduct(request, response) {
  try {
    const { productId } = request.params;
    const logs = await prisma.stockLog.findMany({
      where: { productId },
      include: {
        product: {
          select: { title: true, sku: true }
        }
      },
      orderBy: { createdAt: "desc" }
    });
    return response.json(logs);
  } catch (error) {
    console.error("Error fetching stock logs for product:", error);
    return response.status(500).json({ error: "Error fetching stock logs for product" });
  }
}

async function createStockAdjustment(request, response) {
  try {
    const { productId, quantity, notes } = request.body;
    // quantity is the difference (e.g. +5 or -2)

    if (!productId || quantity === undefined) {
      return response.status(400).json({ error: "Product ID and quantity adjustment are required" });
    }

    const product = await prisma.product.findUnique({
      where: { id: productId }
    });

    if (!product) {
      return response.status(404).json({ error: "Product not found" });
    }

    const newStock = product.inStock + parseInt(quantity, 10);
    if (newStock < 0) {
      return response.status(400).json({ error: "Resulting stock cannot be negative" });
    }

    // Update in transaction
    const log = await prisma.$transaction(async (tx) => {
      // 1. Update product
      await tx.product.update({
        where: { id: productId },
        data: {
          inStock: newStock
        }
      });

      // 2. Create log
      const newLog = await tx.stockLog.create({
        data: {
          productId,
          type: "adjustment",
          quantity: parseInt(quantity, 10),
          notes: notes || "Điều chỉnh tồn kho thủ công"
        }
      });

      return newLog;
    });

    return response.status(201).json(log);
  } catch (error) {
    console.error("Error creating stock adjustment:", error);
    return response.status(500).json({ error: "Error creating stock adjustment" });
  }
}

module.exports = {
  getAllStockLogs,
  getStockLogsByProduct,
  createStockAdjustment
};
