
import Product from "../models/product.js";
import mongoose from "mongoose";
import Order from "../models/Order.js";

// Add product
export const addProduct = async (req, res) => {
    try {
        console.log("Received product data:", req.body);

        const {
            name,
            category,
            price,
            stock,
            image,
            images,
            description
        } = req.body;

        if (
            !name ||
            !category ||
            price === undefined ||
            stock === undefined ||
            !description
        ) {
            return res.status(400).json({
                message: "Please fill all required fields"
            });
        }

        if (!mongoose.Types.ObjectId.isValid(category)) {
            return res.status(400).json({
                message: "Please select a valid category"
            });
        }

        const product = await Product.create({
            name,
            category,
            price,
            stock,
            image,
            images: Array.isArray(images) ? images : [],
            description
        });

        return res.status(201).json({
            message: "Product added successfully",
            product
        });

    } catch (error) {
        console.error("Add product error:", error);

        return res.status(500).json({
            message: "Failed to add product",
            error: error.message
        });
    }
};


// Get all products
export const getProducts = async (req, res) => {
    try {
        const products = await Product.find()
            .populate("category", "name")
            .sort({ createdAt: -1 });

        // Count sold quantity from successful payments only
        const salesData = await Order.aggregate([
            {
                $match: {
                    paymentStatus: "paid"
                }
            },
            {
                $unwind: "$products"
            },
            {
                $group: {
                    _id: "$products.product",
                    totalSold: {
                        $sum: "$products.quantity"
                    }
                }
            }
        ]);

        // Add totalSold and isBestSeller to each product
        const updatedProducts = products.map((product) => {
            const sale = salesData.find(
                (item) =>
                    String(item._id) === String(product._id)
            );

            const totalSold = sale ? sale.totalSold : 0;

            return {
                ...product.toObject(),
                totalSold,
                isBestSeller: totalSold > 5
            };
        });

        return res.status(200).json({
            products: updatedProducts
        });

    } catch (error) {
        console.error("Get products error:", error);

        return res.status(500).json({
            message: "Failed to fetch products",
            error: error.message
        });
    }
};


// Update product
export const updateProduct = async (req, res) => {
    try {
        const { category } = req.body;

        if (
            category !== undefined &&
            !mongoose.Types.ObjectId.isValid(category)
        ) {
            return res.status(400).json({
                message: "Please select a valid category"
            });
        }

        const product = await Product.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        ).populate("category", "name");

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        return res.status(200).json({
            message: "Product updated successfully",
            product
        });

    } catch (error) {
        console.error("Update product error:", error);

        return res.status(500).json({
            message: "Failed to update product",
            error: error.message
        });
    }
};


// Delete product
export const deleteProduct = async (req, res) => {
    try {
        const product = await Product.findByIdAndDelete(req.params.id);

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        return res.status(200).json({
            message: "Product deleted successfully"
        });

    } catch (error) {
        console.error("Delete product error:", error);

        return res.status(500).json({
            message: "Failed to delete product",
            error: error.message
        });
    }
};
