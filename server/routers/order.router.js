const express = require('express');
const { createOrder, updateOrder, getAllUserOrder, getOrderById, getAllOrder, cencelMyOrder } = require('../controllers/order.controller');
const checkRole = require('../middleweres/checkRole.middleware');

const orderRouter = express.Router();

orderRouter.get('/userOrders', getAllUserOrder)
orderRouter.get('/allOrders', getAllOrder)
orderRouter.get('/:id', getOrderById)

orderRouter.post('/', createOrder)

orderRouter.patch('/cencelMyOrder/:id', cencelMyOrder)
orderRouter.patch('/:id', checkRole('admin'), updateOrder)


module.exports = orderRouter 