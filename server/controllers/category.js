const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

// Helper to generate slug
function slugify(text) {
  return text
    .toString()
    .toLowerCase()
    .normalize("NFD") // Split accents from characters
    .replace(/[\u0300-\u036f]/g, "") // Remove accents
    .replace(/đ/g, "d")
    .replace(/Đ/g, "d")
    .replace(/[^a-z0-9 -]/g, "") // Remove invalid chars
    .replace(/\s+/g, "-") // Collapse whitespace and replace by -
    .replace(/-+/g, "-") // Collapse dashes
    .trim()
    .replace(/^-+/, "") // Trim - from start of text
    .replace(/-+$/, ""); // Trim - from end of text
}

async function createCategory(request, response) {
  try {
    const { name, description, image, parentId } = request.body;
    if (!name) {
      return response.status(400).json({ error: "Name is required" });
    }

    const slug = request.body.slug || slugify(name);

    // Check for duplicate name/slug
    const existingName = await prisma.category.findFirst({ where: { name } });
    if (existingName) {
      return response.status(400).json({ error: "Category name already exists" });
    }

    const existingSlug = await prisma.category.findFirst({ where: { slug } });
    if (existingSlug) {
      return response.status(400).json({ error: "Category slug already exists" });
    }

    const category = await prisma.category.create({
      data: {
        name,
        slug,
        description: description || null,
        image: image || null,
        parentId: parentId || null,
      },
    });
    return response.status(201).json(category);
  } catch (error) {
    console.error("Error creating category:", error);
    return response.status(500).json({ error: "Error creating category" });
  }
}

async function updateCategory(request, response) {
  try {
    const { id } = request.params;
    const { name, description, image, parentId } = request.body;

    const existingCategory = await prisma.category.findUnique({
      where: { id },
    });

    if (!existingCategory) {
      return response.status(404).json({ error: "Category not found" });
    }

    // Prevent circular reference (cannot set category's parent to itself)
    if (parentId === id) {
      return response.status(400).json({ error: "A category cannot be its own parent" });
    }

    const slug = request.body.slug || (name ? slugify(name) : existingCategory.slug);

    // Validate name uniqueness if changing
    if (name && name !== existingCategory.name) {
      const dup = await prisma.category.findFirst({ where: { name } });
      if (dup) return response.status(400).json({ error: "Category name already exists" });
    }

    // Validate slug uniqueness if changing
    if (slug !== existingCategory.slug) {
      const dup = await prisma.category.findFirst({ where: { slug } });
      if (dup) return response.status(400).json({ error: "Category slug already exists" });
    }

    const updatedCategory = await prisma.category.update({
      where: { id },
      data: {
        name: name !== undefined ? name : existingCategory.name,
        slug,
        description: description !== undefined ? description : existingCategory.description,
        image: image !== undefined ? image : existingCategory.image,
        parentId: parentId !== undefined ? (parentId || null) : existingCategory.parentId,
      },
    });

    return response.status(200).json(updatedCategory);
  } catch (error) {
    console.error("Error updating category:", error);
    return response.status(500).json({ error: "Error updating category" });
  }
}

async function deleteCategory(request, response) {
  try {
    const { id } = request.params;

    // Check if category has subcategories
    const hasChildren = await prisma.category.findFirst({
      where: { parentId: id }
    });
    if (hasChildren) {
      return response.status(400).json({ 
        error: "Cannot delete category because it has subcategories. Please delete subcategories first." 
      });
    }

    // Check if category has products
    const hasProducts = await prisma.product.findFirst({
      where: { categoryId: id }
    });
    if (hasProducts) {
      return response.status(400).json({
        error: "Cannot delete category because it contains products. Please move or delete products first."
      });
    }

    await prisma.category.delete({
      where: { id },
    });
    return response.status(204).send();
  } catch (error) {
    console.log(error);
    return response.status(500).json({ error: "Error deleting category" });
  }
}

async function getCategory(request, response) {
  try {
    const { id } = request.params;
    const category = await prisma.category.findUnique({
      where: { id },
      include: {
        parent: { select: { id: true, name: true } }
      }
    });
    if (!category) {
      return response.status(404).json({ error: "Category not found" });
    }
    return response.status(200).json(category);
  } catch (error) {
    return response.status(500).json({ error: "Error fetching category" });
  }
}

async function getAllCategories(request, response) {
  try {
    const categories = await prisma.category.findMany({
      include: {
        parent: { select: { name: true } },
        products: { select: { id: true } }
      },
      orderBy: { name: "asc" },
    });
    
    // Map to include a productCount
    const mapped = categories.map((cat) => ({
      id: cat.id,
      name: cat.name,
      slug: cat.slug,
      description: cat.description,
      image: cat.image,
      parentId: cat.parentId,
      parentName: cat.parent ? cat.parent.name : null,
      productCount: cat.products.length
    }));

    return response.json(mapped);
  } catch (error) {
    console.error("Error fetching categories:", error);
    return response.status(500).json({ error: "Error fetching categories" });
  }
}

module.exports = {
  createCategory,
  updateCategory,
  deleteCategory,
  getCategory,
  getAllCategories,
};
