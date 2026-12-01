import mongoose from "mongoose";


const productSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true
        },

        description: {
            type: String,
            required: true
        },

        price: {
            type: Number,
            required: true,
            min: 0
        },

        category: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Category",
            required: true
        },

        image: {
            type: String,

        },
        images: {
    type: [String],
    default: [],
},

        stock: {
            type: Number,
            required: true,
            default: 0,
            min: 0
        },

        soldQuantity: {
            type: Number,
            default: 0,
            min: 0
        },
        isBestSeller: {
    type: Boolean,
    default: false
},

        sizes: {
            type: [String],
            default: []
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

const Product =
    mongoose.models.Product ||
    mongoose.model("Product", productSchema);

export default Product;