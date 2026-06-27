const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

async function getAllStockImports(request, response) {
  try {
    const imports = await prisma.stockImport.findMany({
      include: {
        supplier: {
          select: { name: true }
        }
      },
      orderBy: { createdAt: "desc" }
    });
    return response.json(imports);
  } catch (error) {
    console.error("Error fetching stock imports:", error);
    return response.status(500).json({ error: "Error fetching stock imports" });
  }
}

async function getStockImport(request, response) {
  try {
    const { id } = request.params;
    const stockImport = await prisma.stockImport.findUnique({
      where: { id },
      include: {
        supplier: true,
        items: {
          include: {
            product: {
              select: { id: true, title: true, mainImage: true, sku: true, price: true }
            }
          }
        }
      }
    });
    if (!stockImport) {
      return response.status(404).json({ error: "Stock import not found" });
    }
    return response.json(stockImport);
  } catch (error) {
    console.error("Error fetching stock import:", error);
    return response.status(500).json({ error: "Error fetching stock import" });
  }
}

async function createStockImport(request, response) {
  try {
    const { supplierId, notes, items } = request.body;
    // items is an array of { productId, quantity, costPrice }

    if (!items || !Array.isArray(items) || items.length === 0) {
      return response.status(400).json({ error: "Items are required" });
    }

    // Auto-generate code: IMP-YYYYMMDD-XXXX
    const dateStr = new Date().toISOString().slice(0, 10).replace(/-/g, "");
    const countToday = await prisma.stockImport.count({
      where: {
        code: {
          startsWith: `IMP-${dateStr}`
        }
      }
    });
    const code = `IMP-${dateStr}-${String(countToday + 1).padStart(3, "0")}`;

    // Calculate total cost
    let totalCost = 0;
    for (const item of items) {
      totalCost += (item.quantity || 0) * (item.costPrice || 0);
    }

    // Create inside a transaction
    const result = await prisma.$transaction(async (tx) => {
      const stockImport = await tx.stockImport.create({
        data: {
          code,
          supplierId: supplierId || null,
          totalCost,
          notes: notes || "",
          status: "pending"
        }
      });

      // Create import items
      const itemData = items.map((item) => ({
        stockImportId: stockImport.id,
        productId: item.productId,
        quantity: parseInt(item.quantity, 10),
        costPrice: parseInt(item.costPrice, 10)
      }));

      await tx.stockImportItem.createMany({
        data: itemData
      });

      return stockImport;
    });

    return response.status(201).json(result);
  } catch (error) {
    console.error("Error creating stock import:", error);
    return response.status(500).json({ error: "Error creating stock import" });
  }
}

async function updateStockImport(request, response) {
  try {
    const { id } = request.params;
    const { supplierId, notes, items } = request.body;

    const existing = await prisma.stockImport.findUnique({
      where: { id },
      include: { items: true }
    });

    if (!existing) {
      return response.status(404).json({ error: "Stock import not found" });
    }

    if (existing.status !== "pending") {
      return response.status(400).json({ error: "Can only update pending stock imports" });
    }

    // Calculate total cost
    let totalCost = 0;
    if (items && Array.isArray(items)) {
      for (const item of items) {
        totalCost += (item.quantity || 0) * (item.costPrice || 0);
      }
    } else {
      totalCost = existing.totalCost;
    }

    const result = await prisma.$transaction(async (tx) => {
      // Update main import record
      const updatedImport = await tx.stockImport.update({
        where: { id },
        data: {
          supplierId: supplierId !== undefined ? (supplierId || null) : existing.supplierId,
          notes: notes !== undefined ? notes : existing.notes,
          totalCost
        }
      });

      // If items are provided, replace them
      if (items && Array.isArray(items)) {
        // Delete old items
        await tx.stockImportItem.deleteMany({
          where: { stockImportId: id }
        });

        // Insert new items
        const itemData = items.map((item) => ({
          stockImportId: id,
          productId: item.productId,
          quantity: parseInt(item.quantity, 10),
          costPrice: parseInt(item.costPrice, 10)
        }));

        await tx.stockImportItem.createMany({
          data: itemData
        });
      }

      return updatedImport;
    });

    return response.json(result);
  } catch (error) {
    console.error("Error updating stock import:", error);
    return response.status(500).json({ error: "Error updating stock import" });
  }
}

async function completeStockImport(request, response) {
  try {
    const { id } = request.params;
    const { importedBy } = request.body; // User id or name

    const stockImport = await prisma.stockImport.findUnique({
      where: { id },
      include: { items: true }
    });

    if (!stockImport) {
      return response.status(404).json({ error: "Stock import not found" });
    }

    if (stockImport.status !== "pending") {
      return response.status(400).json({ error: "Stock import is already completed or cancelled" });
    }

    // Update product stock and insert logs in a transaction
    await prisma.$transaction(async (tx) => {
      // 1. Mark stock import as completed
      await tx.stockImport.update({
        where: { id },
        data: {
          status: "completed",
          importedBy: importedBy || "Admin",
          importedAt: new Date()
        }
      });

      // 2. Loop through items and update products
      for (const item of stockImport.items) {
        const product = await tx.product.findUnique({
          where: { id: item.productId }
        });

        if (product) {
          // Update product stock and cost price
          await tx.product.update({
            where: { id: item.productId },
            data: {
              inStock: product.inStock + item.quantity,
              costPrice: item.costPrice // Set the latest cost price
            }
          });

          // Write Stock Movement Log
          await tx.stockLog.create({
            data: {
              productId: item.productId,
              type: "import",
              quantity: item.quantity,
              reference: stockImport.code,
              notes: `Nhập hàng từ phiếu ${stockImport.code}`
            }
          });
        }
      }
    });

    return response.json({ message: "Stock import completed successfully and inventory updated" });
  } catch (error) {
    console.error("Error completing stock import:", error);
    return response.status(500).json({ error: "Error completing stock import" });
  }
}

async function cancelStockImport(request, response) {
  try {
    const { id } = request.params;

    const stockImport = await prisma.stockImport.findUnique({
      where: { id }
    });

    if (!stockImport) {
      return response.status(404).json({ error: "Stock import not found" });
    }

    if (stockImport.status !== "pending") {
      return response.status(400).json({ error: "Can only cancel pending stock imports" });
    }

    const updated = await prisma.stockImport.update({
      where: { id },
      data: {
        status: "cancelled"
      }
    });

    return response.json(updated);
  } catch (error) {
    console.error("Error cancelling stock import:", error);
    return response.status(500).json({ error: "Error cancelling stock import" });
  }
}

module.exports = {
  getAllStockImports,
  getStockImport,
  createStockImport,
  updateStockImport,
  completeStockImport,
  cancelStockImport
};
