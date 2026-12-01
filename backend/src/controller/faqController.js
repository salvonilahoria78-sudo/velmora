import FAQ from "../models/faq.js";

// 1. Get all FAQs
export const getFAQs = async (req, res) => {
try {
const faqs = await FAQ.find().sort({ createdAt: -1 });


    res.status(200).json({
        success: true,
        faqs
    });
} catch (error) {
    res.status(500).json({
        success: false,
        message: "Failed to fetch FAQs",
        error: error.message
    });
}


};

// 2. Add a new FAQ
export const addFAQ = async (req, res) => {
try {
const { question, answer } = req.body;


    if (!question?.trim() || !answer?.trim()) {
        return res.status(400).json({
            success: false,
            message: "Question and answer are required"
        });
    }

    const faq = await FAQ.create({
        question: question.trim(),
        answer: answer.trim()
    });

    res.status(201).json({
        success: true,
        message: "FAQ added successfully",
        faq
    });
} catch (error) {
    res.status(500).json({
        success: false,
        message: "Failed to add FAQ",
        error: error.message
    });
}


};

// 3. Update an existing FAQ
export const updateFAQ = async (req, res) => {
try {
const { question, answer } = req.body;


    if (!question?.trim() || !answer?.trim()) {
        return res.status(400).json({
            success: false,
            message: "Question and answer are required"
        });
    }

    const faq = await FAQ.findByIdAndUpdate(
        req.params.id,
        {
            question: question.trim(),
            answer: answer.trim()
        },
        { new: true, runValidators: true }
    );

    if (!faq) {
        return res.status(404).json({
            success: false,
            message: "FAQ not found"
        });
    }

    res.status(200).json({
        success: true,
        message: "FAQ updated successfully",
        faq
    });
} catch (error) {
    res.status(500).json({
        success: false,
        message: "Failed to update FAQ",
        error: error.message
    });
}


};

// 4. Delete an FAQ
export const deleteFAQ = async (req, res) => {
try {
const faq = await FAQ.findByIdAndDelete(req.params.id);


    if (!faq) {
        return res.status(404).json({
            success: false,
            message: "FAQ not found"
        });
    }

    res.status(200).json({
        success: true,
        message: "FAQ deleted successfully"
    });
} catch (error) {
    res.status(500).json({
        success: false,
        message: "Failed to delete FAQ",
        error: error.message
    });
}


};
