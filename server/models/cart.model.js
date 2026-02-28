const mongoose = require('mongoose');

const cartSchema = new mongoose.Schema({

    userId: {
        type: mongoose.Schema.Types.ObjectId,
        required: [true, "UserId is required"],
    },
    products: [
        {
            productId: mongoose.Schema.Types.ObjectId,
            productName: String,
            category: String,
            quantity: Number,
            price: Number,
            imgURL: String
        }
    ],
    total:{
        type:Number
    },
    

}, { timestamps: true })

const Cart = mongoose.model('cart', cartSchema);

module.exports = Cart;

