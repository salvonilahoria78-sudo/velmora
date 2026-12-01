
import Policy from "../models/policy.js";

// Get all policies
export const getPolicies = async (req, res) => {
    try {
        const Policies = await Policy.find().sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            Policies,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

// Add new policy
export const addPolicy = async (req, res) => {
    try {
        const { title, type, content, isActive } = req.body;

        if (!title?.trim() || !type || !content?.trim()) {
            return res.status(400).json({
                success: false,
                message: "Title, type and content are required.",
            });
        }

        const policy = await Policy.create({
            title: title.trim(),
            type,
            content: content.trim(),
            isActive: isActive ?? true,
        });

        res.status(201).json({
            success: true,
            message: "Policy added successfully!",
            policy,
        });
    } catch (error) {
        console.error("Add policy error:", error);

        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

// Update policy
export const updatePolicy = async (req, res) => {
    try {
        const { title, type, content, isActive } = req.body;

        const policy = await Policy.findByIdAndUpdate(
            req.params.id,
            {
                title,
                type,
                content,
                isActive,
            },
            {
                new: true,
                runValidators: true,
            }
        );

        if (!policy) {
            return res.status(404).json({
                success: false,
                message: "Policy not found.",
            });
        }

        res.status(200).json({
            success: true,
            message: "Policy updated successfully!",
            policy,
        });
    } catch (error) {
        console.error("Update policy error:", error);

        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

// Delete policy
export const deletePolicy = async (req, res) => {
    try {
        const policy = await Policy.findByIdAndDelete(req.params.id);

        if (!policy) {
            return res.status(404).json({
                success: false,
                message: "Policy not found.",
            });
        }

        res.status(200).json({
            success: true,
            message: "Policy deleted successfully!",
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

