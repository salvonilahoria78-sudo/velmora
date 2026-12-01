
import Discount from "../models/discount.js";

// 1. Add Discount
export const addDiscount = async (req, res) => {
    try {
        const {
            name,
            product,
            percentage,
            startDate,
            endDate,
            isActive
        } = req.body;

        if (!name || !product || percentage == null || !startDate || !endDate) {
            return res.status(400).json({
                success: false,
                message: "Please provide all required fields"
            });
        }

        if (Number(percentage) < 1 || Number(percentage) > 100) {
            return res.status(400).json({
                success: false,
                message: "Discount percentage must be between 1 and 100"
            });
        }

        if (new Date(endDate) <= new Date(startDate)) {
            return res.status(400).json({
                success: false,
                message: "End date must be after start date"
            });
        }

        const discount = await Discount.create({
            name,
            product,
            percentage,
            startDate,
            endDate,
            isActive
        });

        res.status(201).json({
            success: true,
            message: "Discount added successfully",
            discount
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// 2. Get All Discounts
export const getDiscounts = async (req, res) => {
    try {
        const discounts = await Discount.find()
            .populate("product", "name price image")
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            discounts
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// 3. Get Single Discount
export const getDiscountById = async (req, res) => {
    try {
        const discount = await Discount.findById(req.params.id)
            .populate("product", "name price image");

        if (!discount) {
            return res.status(404).json({
                success: false,
                message: "Discount not found"
            });
        }

        res.status(200).json({
            success: true,
            discount
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// 4. Update Discount
export const updateDiscount = async (req, res) => {
    try {
        const discount = await Discount.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        ).populate("product", "name price image");

        if (!discount) {
            return res.status(404).json({
                success: false,
                message: "Discount not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Discount updated successfully",
            discount
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// 5. Delete Discount
export const deleteDiscount = async (req, res) => {
    try {
        const discount = await Discount.findByIdAndDelete(req.params.id);

        if (!discount) {
            return res.status(404).json({
                success: false,
                message: "Discount not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Discount deleted successfully"
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

