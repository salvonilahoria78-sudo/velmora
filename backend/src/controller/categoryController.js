import Category from "../models/Category.js";

// Add category  post
export const addCategory = async (req, res) => {
    try {
        const { name, description, image } = req.body;

        if (!name || !name.trim()) {
            return res.status(400).json({
                message: "Category name is required"
            });
        }

        const existingCategory = await Category.findOne({
            name: name.trim()
        });

        if (existingCategory) {
            return res.status(409).json({
                message: "Category already exists"
            });
        }

        const category = await Category.create({
            name: name.trim(),
            description: description || "",
            image:image
        });

        return res.status(201).json({
            message: "Category added successfully",
            category
        });
    } catch (error) {
        console.error("Add category error:", error);

        return res.status(500).json({
            message: "Failed to add category",
            error: error.message
        });
    }
};

// Get all categories get
export const getCategories = async (req, res) => {
    try {
        const categories = await Category.find().sort({ createdAt: -1 });

        return res.status(200).json({ categories });
    } catch (error) {
        console.error("Get categories error:", error);

        return res.status(500).json({
            message: "Failed to fetch categories",
            error: error.message
        });
    }
};

// Delete category delete
export const deleteCategory = async (req, res) => {
    try {
        const category = await Category.findByIdAndDelete(req.params.id);

        if (!category) {
            return res.status(404).json({
                message: "Category not found"
            });
        }

        return res.status(200).json({
            message: "Category deleted successfully"
        });
    } catch (error) {
        console.error("Delete category error:", error);

        return res.status(500).json({
            message: "Failed to delete category",
            error: error.message
        });
    }
};
// Get category by ID
export const getCategoryById = async (req, res) => {
    try {
        const category = await Category.findById(req.params.id);

        if (!category) {
            return res.status(404).json({
                message: "Category not found"
            });
        }

        return res.status(200).json({ category });
    } catch (error) {
        console.error("Get category by ID error:", error);

        return res.status(500).json({
            message: "Failed to fetch category",
            error: error.message
        });
    }
};
// Update category put 
export const updateCategory = async (req, res) => {
    try {
        const { name, description,image } = req.body;

        if (!name || !name.trim()) {
            return res.status(400).json({
                message: "Category name is required"
            });
        }

        const existingCategory = await Category.findOne({
            name: name.trim(),
            _id: { $ne: req.params.id }
        });

        if (existingCategory) {
            return res.status(409).json({
                message: "Category already exists"
            });
        }

        const category = await Category.findByIdAndUpdate(
            req.params.id,
            {
                name: name.trim(),
                description: description || "",
                image: image
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!category) {
            return res.status(404).json({
                message: "Category not found"
            });
        }

        return res.status(200).json({
            message: "Category updated successfully",
            category
        });
    } catch (error) {
        console.error("Update category error:", error);

        return res.status(500).json({
            message: "Failed to update category",
            error: error.message
        });
    }
};