
import mongoose from "mongoose";

const comboSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true
        },

        description: {
            type: String,
            required: true
        },

        products: [
            {
                product: {
                    type: mongoose.Schema.Types.ObjectId,
                    ref: "Product",
                    required: true
                },
                quantity: {
                    type: Number,
                    default: 1
                }
            }
        ],

        originalPrice: {
            type: Number,
            required: true,
            min: 0
        },

        price: {
            type: Number,
            required: true,
            min: 0
        },

        image: {
            type: String
        },

     
        

        stock: {
            type: Number,
            default: 0
        },

        isActive: {
            type: Boolean,
            default: true
        }
    },
    {
        timestamps: true
    }
);

// Validate selling price
comboSchema.pre("validate", function () {
    if (
        this.originalPrice !== undefined &&
        this.price !== undefined &&
        this.price > this.originalPrice
    ) {
        this.invalidate(
            "price",
            "Selling price cannot be greater than original price"
        );
    }
});

const Combo = mongoose.model("Combo", comboSchema);

export default Combo;
