import mongoose from "mongoose"; //admin ke bnaye coupon da record save hoye ga
const couponSchema = new mongoose.Schema(
    {
        couponCode :{
            type:String,
            required:true,
            unique:true,
            trim:true,
            uppercase:true
        },
        
        couponType :{
            type:String,
            required:true
        },
        
        festivalName: {
    type: String,
    default: ""
},
        customerType :{
            type:String,
            enum:[
                "firstOrder",
                "secondOrder",
                "thirdOrder",
                "allCustomers"
               
            ],
            required:true
        },
        discountType :{
            type:String,
            enum:["percentage","fixed"],
            required:true 
        },
        discountValue :{
            type:Number,
            required:true,
            min:1
        },
        minOrderValue :{
            type:Number,
            min:0
        },
        maxOrderValue :{
            type:Number,
            default:null,
           min:0
        },
        startDate :{
            type:Date
        },
        endDate :{
            type:Date
        },
        usageLimit :{
            type:Number,
            required:true,
            min:1
        },
        usedCount :{
            type:Number,
            default:0,
            min:0
        },
        perUserLimit :{
            type:Number,
            required:true,
            default:1,
            min:1
        },
        isActive :{
            type:Boolean,
            default:true
        }
    },
    { timestamps: true


    }
)
const Coupon = mongoose.model("Coupon", couponSchema);
export default Coupon;