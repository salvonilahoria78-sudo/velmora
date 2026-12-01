
import mongoose from "mongoose";

const policySchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true,
        },

        type: {
            type: String,
            required: true,
            enum: [
                "return",
                "exchange",
                "privacy",
                "shipping",
            ],
        },

        content: {
            type: String,
            required: true,
            trim: true,
        },

        isActive: {
            type: Boolean,
            default: true,
        },
    },
    {
        timestamps: true,
    }
);

const Policy = mongoose.model("Policy", policySchema);

export default Policy;

