import Wishlist from "../models/wishlist.js";
import Product from "../models/product.js";

// 1. Add product to Wishlist
export const addToWishlist = async (req, res) => {
    try {
        const { userId, productId } = req.body;

        // Check required fields
        if (!userId || !productId) {
            return res.status(400).json({
                message: "User ID and Product ID are required"
            });
        }

        // Check if product exists
        const product = await Product.findById(productId);

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        // Find user's wishlist
        let wishlist = await Wishlist.findOne({
            user: userId
        });

        // Create wishlist if it doesn't exist
        if (!wishlist) {
            wishlist = new Wishlist({
                user: userId,
                products: [productId]
            });
        } else {
            // Check if product already exists
            const alreadyExists = wishlist.products.some(
                (id) => id.toString() === productId
            );

            if (alreadyExists) {
                return res.status(400).json({
                    message: "Product already in wishlist"
                });
            }

            // Add product to existing wishlist
            wishlist.products.push(productId);
        }

        // Save wishlist
        await wishlist.save();

        return res.status(200).json({
            message: "Product added to wishlist",
            wishlist
        });

    } catch (error) {
        return res.status(500).json({
            message: "Failed to add product to wishlist",
            error: error.message
        });
    }
};


// 2. Get user's Wishlist
export const getWishlist = async (req, res) => {
    try {
        const { userId } = req.query;

        // Check user ID
        if (!userId) {
            return res.status(400).json({
                message: "User ID is required"
            });
        }

        // Find wishlist and get complete product details
        const wishlist = await Wishlist.findOne({
            user: userId
        }).populate({
            path: "products",
            populate: {
                path: "category",
                select: "name"
            }
        });

        // If wishlist doesn't exist
        if (!wishlist) {
            return res.status(200).json({
                products: []
            });
        }

        return res.status(200).json({
            products: wishlist.products
        });

    } catch (error) {
        return res.status(500).json({
            message: "Failed to fetch wishlist",
            error: error.message
        });
    }
};


// 3. Remove product from Wishlist
export const removeFromWishlist = async (req, res) => {
    try {
        const { productId } = req.params;
        const { userId } = req.body;

        // Check required fields
        if (!userId || !productId) {
            return res.status(400).json({
                message: "User ID and Product ID are required"
            });
        }

        // Find user's wishlist
        const wishlist = await Wishlist.findOne({
            user: userId
        });

        if (!wishlist) {
            return res.status(404).json({
                message: "Wishlist not found"
            });
        }

        // Check if product exists in wishlist
        const productExists = wishlist.products.some(
            (id) => id.toString() === productId
        );

        if (!productExists) {
            return res.status(404).json({
                message: "Product not found in wishlist"
            });
        }

        // Remove product from array
        wishlist.products = wishlist.products.filter(
            (id) => id.toString() !== productId
        );

        // Save updated wishlist
        await wishlist.save();

        return res.status(200).json({
            message: "Product removed from wishlist",
            products: wishlist.products
        });

    } catch (error) {
        return res.status(500).json({
            message: "Failed to remove product from wishlist",
            error: error.message
        });
    }
};