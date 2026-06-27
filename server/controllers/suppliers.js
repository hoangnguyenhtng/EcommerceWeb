const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

async function getAllSuppliers(request, response) {
  try {
    const suppliers = await prisma.supplier.findMany({
      orderBy: { name: "asc" }
    });
    return response.json(suppliers);
  } catch (error) {
    console.error("Error fetching suppliers:", error);
    return response.status(500).json({ error: "Error fetching suppliers" });
  }
}

async function getSupplier(request, response) {
  try {
    const { id } = request.params;
    const supplier = await prisma.supplier.findUnique({
      where: { id }
    });
    if (!supplier) {
      return response.status(404).json({ error: "Supplier not found" });
    }
    return response.json(supplier);
  } catch (error) {
    console.error("Error fetching supplier:", error);
    return response.status(500).json({ error: "Error fetching supplier" });
  }
}

async function createSupplier(request, response) {
  try {
    const { name, email, phone, address, contactName, notes } = request.body;
    if (!name) {
      return response.status(400).json({ error: "Name is required" });
    }
    const supplier = await prisma.supplier.create({
      data: { name, email, phone, address, contactName, notes }
    });
    return response.status(201).json(supplier);
  } catch (error) {
    console.error("Error creating supplier:", error);
    return response.status(500).json({ error: "Error creating supplier" });
  }
}

async function updateSupplier(request, response) {
  try {
    const { id } = request.params;
    const { name, email, phone, address, contactName, notes } = request.body;
    
    const existing = await prisma.supplier.findUnique({ where: { id } });
    if (!existing) {
      return response.status(404).json({ error: "Supplier not found" });
    }

    const updated = await prisma.supplier.update({
      where: { id },
      data: { name, email, phone, address, contactName, notes }
    });
    return response.json(updated);
  } catch (error) {
    console.error("Error updating supplier:", error);
    return response.status(500).json({ error: "Error updating supplier" });
  }
}

async function deleteSupplier(request, response) {
  try {
    const { id } = request.params;
    
    // Check if supplier has imports linked
    const linkedImports = await prisma.stockImport.findFirst({
      where: { supplierId: id }
    });
    if (linkedImports) {
      return response.status(400).json({ 
        error: "Cannot delete supplier because there are active stock imports linked to it." 
      });
    }

    await prisma.supplier.delete({ where: { id } });
    return response.status(204).send();
  } catch (error) {
    console.error("Error deleting supplier:", error);
    return response.status(500).json({ error: "Error deleting supplier" });
  }
}

module.exports = {
  getAllSuppliers,
  getSupplier,
  createSupplier,
  updateSupplier,
  deleteSupplier
};
