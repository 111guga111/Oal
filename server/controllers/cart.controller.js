const Cart = require("../models/cart.model");
const Product = require("../models/product.model");





//get user Cart if it exists
const getUserCart = async (req, res) => {
    try {
        const { userId } = req.user;

        const cart = await Cart.findOne({ userId })

        res.status(200).json(cart);

    } catch (err) {
        console.error(err);
        res.status(500).json({
            message: "Server error"
        });
    }
};

//add product to carts (will update cart if product exists)
const addToCart = async (req, res) => {
    try {
        const { userId } = req.user;
        const { id, amount } = req.body;

        let cart = await Cart.findOne({ userId });

        const product = await Product.findById(id);

        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }

        const increment = amount ? Math.abs(amount) : 1;

        
        if (product.stock < increment) {
            return res.status(400).json({
                message: "Not enough stock available"
            });
        }

        const productIndex = cart.products.findIndex(
            p => p.productId.equals(id)
        );

        if (productIndex > -1) {
            cart.products[productIndex].quantity += increment;
        } else {
            cart.products.push({
                productId: product._id,
                productName: product.name,
                category: product.category,
                price: product.price,
                quantity: increment,
                imgURL: product.imgURL
            });
        }

        product.stock -= increment;
        await product.save();

        cart.total = cart.products.reduce((acc, item) => acc + item.price * item.quantity,0);

        await cart.save();

        res.status(200).json(cart);

    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
};
 
//delete given amount or 1 of product from cart or decrease the quantity
const deleteProductFromCart = async (req, res) => {
    try {
        const { userId } = req.user;
        const { productId } = req.params;
        const amount = req.body?.amount;

        const cart = await Cart.findOne({ userId });

        if (!cart) {
            return res.status(404).json({ message: "Cart not found" });
        }

        const productIndex = cart.products.findIndex(
            p => p.productId.equals(productId)
        );

        if (productIndex === -1) {
            return res.status(404).json({ message: "Product not found in cart" });
        }

        const cartItem = cart.products[productIndex];

        const decrement = amount ? Math.abs(amount) : 1;
        const validDecrement = Math.min(decrement, cartItem.quantity);

        
        cartItem.quantity -= validDecrement;

        if (cartItem.quantity === 0) {
            cart.products.splice(productIndex, 1);
        }

        const product = await Product.findById(productId);

        if (product) {
            product.stock += validDecrement;
            await product.save();
        }

        
        cart.total = cart.products.reduce(
            (acc, item) => acc + item.price * item.quantity,
            0
        );

        await cart.save();

        return res.status(200).json(cart);

    } catch (err) {
        console.error(err);
        return res.status(500).json({ message: "Server error" });
    }
};

module.exports ={
    addToCart,
    getUserCart,
    deleteProductFromCart,
}