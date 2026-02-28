const express = require('express')
const { addToCart, getUserCart, deleteProductFromCart, createUserCart } = require('../controllers/cart.controller');


const cartRouter = express.Router();

cartRouter.get('/', getUserCart);

cartRouter.post('/add', addToCart);

cartRouter.delete('/:productId', deleteProductFromCart);

module.exports = cartRouter;   