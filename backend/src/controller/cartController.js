
import Cart from "../models/carttemp.js";
import Product from "../models/product.js";
import Combo from "../models/combo.js";

// 1. ADD PRODUCT TO CART
export const addToCart = async (req, res) => {
    try {
        const { userId, productId, quantity = 1 } = req.body;

        if (!userId || !productId) {
            return res.status(400).json({
                message: "User ID and Product ID are required"
            });
        }

        if (!Number.isInteger(quantity) || quantity < 1) {
            return res.status(400).json({
                message: "Invalid quantity"
            });
        }

        const product = await Product.findById(productId);

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        if (product.stock < 1) {
            return res.status(400).json({
                message: "Product is out of stock"
            });
        }

        let cart = await Cart.findOne({ user: userId });

        if (!cart) {
            cart = new Cart({
                user: userId,
                products: [],
                combos: []
            });
        }

        const existingProduct = cart.products.find(
            item => item.product.toString() === productId
        );

        const totalQuantity = existingProduct
            ? existingProduct.quantity + quantity
            : quantity;

        if (totalQuantity > product.stock) {
            return res.status(400).json({
                message: "Not enough product stock available"
            });
        }

        if (existingProduct) {
            existingProduct.quantity = totalQuantity;
        } else {
            cart.products.push({
                product: productId,
                quantity
            });
        }

        await cart.save();

        return res.status(200).json({
            message: "Product added to cart successfully",
            cart
        });

    } catch (error) {
        console.error("Add product error:", error);

        return res.status(500).json({
            message: "Unable to add product to cart",
            error: error.message
        });
    }
};


// 2. ADD COMBO TO CART
export const addComboToCart = async (req, res) => {
    try {
        const { userId, comboId, quantity = 1 } = req.body;

        if (!userId || !comboId) {
            return res.status(400).json({
                message: "User ID and Combo ID are required"
            });
        }

        if (!Number.isInteger(quantity) || quantity < 1) {
            return res.status(400).json({
                message: "Invalid quantity"
            });
        }

        const combo = await Combo.findById(comboId);

        if (!combo || !combo.isActive) {
            return res.status(404).json({
                message: "Combo not found"
            });
        }

        if (combo.stock < 1) {
            return res.status(400).json({
                message: "Combo is out of stock"
            });
        }

        let cart = await Cart.findOne({ user: userId });

        if (!cart) {
            cart = new Cart({
                user: userId,
                products: [],
                combos: []
            });
        }

        if (!cart.combos) {
            cart.combos = [];
        }

        const existingCombo = cart.combos.find(
            item => item.combo.toString() === comboId
        );

        const totalQuantity = existingCombo
            ? existingCombo.quantity + quantity
            : quantity;

        if (totalQuantity > combo.stock) {
            return res.status(400).json({
                message: "Not enough combo stock available"
            });
        }

        if (existingCombo) {
            existingCombo.quantity = totalQuantity;
        } else {
            cart.combos.push({
                combo: comboId,
                quantity
            });
        }

        await cart.save();

        return res.status(200).json({
            message: "Combo added to cart successfully",
            cart
        });

    } catch (error) {
        console.error("Add combo error:", error);

        return res.status(500).json({
            message: "Unable to add combo to cart",
            error: error.message
        });
    }
};


// 3. GET USER CART
export const getCart = async (req, res) => {
    try {
        const { userId } = req.query;

        if (!userId) {
            return res.status(400).json({
                message: "User ID is required"
            });
        }

        const cart = await Cart.findOne({ user: userId })
            .populate("products.product")
            .populate("combos.combo");

        if (!cart) {
            return res.status(200).json({
                message: "Cart fetched successfully",
                cart: {
                    products: [],
                    combos: []
                }
            });
        }

        return res.status(200).json({
            message: "Cart fetched successfully",
            cart
        });

    } catch (error) {
        console.error("Get cart error:", error);

        return res.status(500).json({
            message: "Unable to fetch cart",
            error: error.message
        });
    }
};


// 4. REMOVE PRODUCT FROM CART
export const removeFromCart = async (req, res) => {
    try {
        const { userId, productId } = req.body;

        if (!userId || !productId) {
            return res.status(400).json({
                message: "User ID and Product ID are required"
            });
        }

        const cart = await Cart.findOne({ user: userId });

        if (!cart) {
            return res.status(404).json({
                message: "Cart not found"
            });
        }

        const initialLength = cart.products.length;

        cart.products = cart.products.filter(
            item => item.product.toString() !== productId
        );

        if (cart.products.length === initialLength) {
            return res.status(404).json({
                message: "Product not found in cart"
            });
        }

        await cart.save();

        return res.status(200).json({
            message: "Product removed successfully",
            cart
        });

    } catch (error) {
        console.error("Remove product error:", error);

        return res.status(500).json({
            message: "Unable to remove product",
            error: error.message
        });
    }
};


// 5. REMOVE COMBO FROM CART
export const removeComboFromCart = async (req, res) => {
    try {
        const { userId, comboId } = req.body;

        if (!userId || !comboId) {
            return res.status(400).json({
                message: "User ID and Combo ID are required"
            });
        }

        const cart = await Cart.findOne({ user: userId });

        if (!cart) {
            return res.status(404).json({
                message: "Cart not found"
            });
        }

        const initialLength = cart.combos.length;

        cart.combos = cart.combos.filter(
            item => item.combo.toString() !== comboId
        );

        if (cart.combos.length === initialLength) {
            return res.status(404).json({
                message: "Combo not found in cart"
            });
        }

        await cart.save();

        return res.status(200).json({
            message: "Combo removed successfully",
            cart
        });

    } catch (error) {
        console.error("Remove combo error:", error);

        return res.status(500).json({
            message: "Unable to remove combo",
            error: error.message
        });
    }
};


// 6. UPDATE PRODUCT QUANTITY
export const updateCart = async (req, res) => {
    try {
        const { userId, productId, quantity } = req.body;

        if (!userId || !productId) {
            return res.status(400).json({
                message: "User ID and Product ID are required"
            });
        }

        if (!Number.isInteger(quantity) || quantity < 1) {
            return res.status(400).json({
                message: "Invalid quantity"
            });
        }

        const cart = await Cart.findOne({ user: userId });

        if (!cart) {
            return res.status(404).json({
                message: "Cart not found"
            });
        }

        const cartItem = cart.products.find(
            item => item.product.toString() === productId
        );

        if (!cartItem) {
            return res.status(404).json({
                message: "Product not found in cart"
            });
        }

        const product = await Product.findById(productId);

        if (!product || quantity > product.stock) {
            return res.status(400).json({
                message: "Not enough product stock available"
            });
        }

        cartItem.quantity = quantity;

        await cart.save();

        return res.status(200).json({
            message: "Product quantity updated",
            cart
        });

    } catch (error) {
        console.error("Update product error:", error);

        return res.status(500).json({
            message: "Unable to update product quantity",
            error: error.message
        });
    }
};


// 7. UPDATE COMBO QUANTITY
export const updateComboCart = async (req, res) => {
    try {
        const { userId, comboId, quantity } = req.body;

        if (!userId || !comboId) {
            return res.status(400).json({
                message: "User ID and Combo ID are required"
            });
        }

        if (!Number.isInteger(quantity) || quantity < 1) {
            return res.status(400).json({
                message: "Invalid quantity"
            });
        }

        const cart = await Cart.findOne({ user: userId });

        if (!cart) {
            return res.status(404).json({
                message: "Cart not found"
            });
        }

        const cartItem = cart.combos.find(
            item => item.combo.toString() === comboId
        );

        if (!cartItem) {
            return res.status(404).json({
                message: "Combo not found in cart"
            });
        }

        const combo = await Combo.findById(comboId);

        if (!combo || quantity > combo.stock) {
            return res.status(400).json({
                message: "Not enough combo stock available"
            });
        }

        cartItem.quantity = quantity;

        await cart.save();

        return res.status(200).json({
            message: "Combo quantity updated",
            cart
        });

    } catch (error) {
        console.error("Update combo error:", error);

        return res.status(500).json({
            message: "Unable to update combo quantity",
            error: error.message
        });
    }
};
