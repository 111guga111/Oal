const mongoose = require('mongoose')



const orderSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        required: [true, "UserId is required"],
    },
    products: [
        {
            productId:mongoose.Schema.Types.ObjectId,
            productName: String,
            quantity: Number,
            price: Number,
            imgURL: {
                type: String,
                default: "/photos/products/Default.jpg",
            },
        }
    ],
    total:{
        type:Number
    },
    location:{
        country: String,
        city: String,
        street: String,
    },
    deliveryTime: {
        type: Date,
        default: null
    },
    status: {
        type: String,
        enum: ["pending", "processing", "shipped", "completed", "cancelled"],
        default: "pending"
    }


}, { timestamps: true })


const Order = mongoose.model('order', orderSchema);

module.exports = Order;