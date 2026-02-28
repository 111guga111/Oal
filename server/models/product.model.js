const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({

    name: {
        type: String,
        required: [true, "Name is required"],
    },
    price: {
        type: Number,
        min: 0,
        required: [true, "Price is required"],
    },
    category: {
        type: String,
        enum: ['clothing', 'shoes', 'accessories'],
        default: "uncategorized"
    },
    gender: {
        type: String,
        enum: ["Male", "Female", "Unisex"],
        default: "Unisex",
    },
    description: {
        type: String,
    },
    stock: {
        type:Number,
        default: 0,
        min: 0
    },
    imgURL: {
        type: String,
        default: "/photos/products/Default.jpg",
    },

}, { timestamps: true })

const Product = mongoose.model('product', productSchema);

module.exports = Product;