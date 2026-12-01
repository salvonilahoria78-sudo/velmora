import mongoose from "mongoose";

const userSchema = new mongoose.Schema({

    name: String,

    email: {
        type: String,
        required: true,
        unique: true
    },

    gender: {
        type: String,
        enum: ["male", "female", "other"]
    },

    favoriteBeautyCategories: {
        type: [String],
        default: []
    },

    password: {
        type: String,
        required: true
    },

    isEmailVerified: {
        type: Boolean,
        default: false
    },

    emailOTP: {
        type: String,
        default: null
    },

    emailOTPExpiry: {
        type: Date,
        default: null
    },

    resetPasswordToken: {
        type: String,
        default: null
    },

    resetPasswordExpiry: {
        type: Date,
        default: null
    },

    role: {
        type: String,
        enum: ["user", "admin"],
        default: "user"
    },

    completedOrders: {
        type: Number,
        default: 0
    }

}, {
    timestamps: true
});

const User = mongoose.model("User", userSchema);

export default User;