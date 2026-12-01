import Combo from "../models/combo.js";
import Product from "../models/product.js";


// ============================================
// ADD COMBO
// ============================================

export const addCombo = async (req, res) => {
    try {

        const {
            name,
            description,
            products,
            originalPrice,
            price,
            image,
            stock
        } = req.body;


        // Required fields validation

        if (
            !name ||
            !description ||
            !products?.length ||
            originalPrice === undefined ||
            price === undefined
        ) {
            return res.status(400).json({
                message: "Please provide all required fields"
            });
        }


        // Price validation

        const actualPrice = Number(originalPrice);
        const sellingPrice = Number(price);

        if (
            !Number.isFinite(actualPrice) ||
            !Number.isFinite(sellingPrice) ||
            actualPrice <= 0 ||
            sellingPrice < 0
        ) {
            return res.status(400).json({
                message: "Please enter valid prices"
            });
        }


        if (sellingPrice > actualPrice) {
            return res.status(400).json({
                message: "Selling price cannot be greater than original price"
            });
        }


        // Check selected products

        for (const item of products) {

            const product = await Product.findById(item.product);

            if (!product) {
                return res.status(404).json({
                    message: "Selected product not found"
                });
            }

            if (!item.quantity || item.quantity < 1) {
                return res.status(400).json({
                    message: "Product quantity must be at least 1"
                });
            }

        }


        // Calculate discount

        const discountPercentage = Math.round(
            ((actualPrice - sellingPrice) / actualPrice) * 100
        );


        // Create Combo

        const newCombo = await Combo.create({

            name,
            description,
            products,

            originalPrice: actualPrice,
            price: sellingPrice,

            image,

            stock: stock || 0

        });


        res.status(201).json({

            message: "Combo added successfully",

            combo: newCombo,

            discountPercentage

        });


    } catch (error) {

        console.log("Add Combo Error:", error);

        res.status(500).json({
            message: error.message
        });

    }
};



// ============================================
// GET ALL COMBOS (CUSTOMER)
// ============================================

export const getCombos = async (req, res) => {

    try {

        const combos = await Combo.find({
            isActive: true
        }).populate("products.product");


        // Calculate discount for every combo

        const updatedCombos = combos.map((combo) => {

            const originalPrice = combo.originalPrice || 0;
            const price = combo.price || 0;

            const discountPercentage = originalPrice > price && originalPrice > 0
                ? Math.round(
                    ((originalPrice - price) / originalPrice) * 100
                )
                : 0;


            return {
                ...combo.toObject(),
                discountPercentage
            };

        });


        res.status(200).json({

            combos: updatedCombos

        });


    } catch (error) {

        console.log("Get Combos Error:", error);

        res.status(500).json({
            message: error.message
        });

    }

};



// ============================================
// GET ALL COMBOS (ADMIN)
// ============================================

export const getAllCombos = async (req, res) => {

    try {

        const combos = await Combo.find()
            .populate("products.product");


        res.status(200).json({

            combos

        });


    } catch (error) {

        console.log("Get All Combos Error:", error);

        res.status(500).json({
            message: error.message
        });

    }

};



// ============================================
// GET SINGLE COMBO
// ============================================

export const getComboById = async (req, res) => {

    try {

        const combo = await Combo.findById(req.params.id)
            .populate("products.product");


        if (!combo) {

            return res.status(404).json({
                message: "Combo not found"
            });

        }


        const originalPrice = combo.originalPrice || 0;
        const price = combo.price || 0;

        const discountPercentage = originalPrice > price && originalPrice > 0
            ? Math.round(
                ((originalPrice - price) / originalPrice) * 100
            )
            : 0;


        res.status(200).json({

            combo: {
                ...combo.toObject(),
                discountPercentage
            }

        });


    } catch (error) {

        console.log("Get Single Combo Error:", error);

        res.status(500).json({
            message: error.message
        });

    }

};



// ============================================
// UPDATE COMBO
// ============================================

export const updateCombo = async (req, res) => {

    try {

        const {
            name,
            description,
            products,
            originalPrice,
            price,
            image,
            stock,
            isActive
        } = req.body;


        // Find existing combo

        const combo = await Combo.findById(req.params.id);


        if (!combo) {

            return res.status(404).json({
                message: "Combo not found"
            });

        }


        // Validate selected products

        if (products) {

            for (const item of products) {

                const product = await Product.findById(item.product);

                if (!product) {

                    return res.status(404).json({
                        message: "Selected product not found"
                    });

                }

                if (!item.quantity || item.quantity < 1) {

                    return res.status(400).json({
                        message: "Product quantity must be at least 1"
                    });

                }

            }

        }


        // Use existing prices if fields are not updated

        const actualPrice = originalPrice !== undefined
            ? Number(originalPrice)
            : combo.originalPrice;

        const sellingPrice = price !== undefined
            ? Number(price)
            : combo.price;


        // Price validation

        if (
            !Number.isFinite(actualPrice) ||
            !Number.isFinite(sellingPrice) ||
            actualPrice <= 0 ||
            sellingPrice < 0
        ) {

            return res.status(400).json({
                message: "Please enter valid prices"
            });

        }


        if (sellingPrice > actualPrice) {

            return res.status(400).json({
                message: "Selling price cannot be greater than original price"
            });

        }


        // Update fields

        if (name !== undefined) combo.name = name;

        if (description !== undefined) combo.description = description;

        if (products !== undefined) combo.products = products;

        combo.originalPrice = actualPrice;

        combo.price = sellingPrice;

        if (image !== undefined) combo.image = image;

        if (stock !== undefined) combo.stock = stock;

        if (isActive !== undefined) combo.isActive = isActive;


        // Save updated combo

        await combo.save();


        const discountPercentage = Math.round(
            ((actualPrice - sellingPrice) / actualPrice) * 100
        );


        const updatedCombo = await Combo.findById(combo._id)
            .populate("products.product");


        res.status(200).json({

            message: "Combo updated successfully",

            combo: updatedCombo,

            discountPercentage

        });


    } catch (error) {

        console.log("Update Combo Error:", error);

        res.status(500).json({
            message: error.message
        });

    }

};



// ============================================
// DELETE COMBO
// ============================================

export const deleteCombo = async (req, res) => {

    try {

        const combo = await Combo.findByIdAndDelete(req.params.id);


        if (!combo) {

            return res.status(404).json({
                message: "Combo not found"
            });

        }


        res.status(200).json({
            message: "Combo deleted successfully"
        });


    } catch (error) {

        console.log("Delete Combo Error:", error);

        res.status(500).json({
            message: error.message
        });

    }

};