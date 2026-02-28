const Cart = require("../models/cart.model");
const Order = require("../models/order.model");
const User = require("../models/user.model");



//user creates order
const createOrder = async (req, res) => {
    try {
        const { userId } = req.user;
        
        const user = await User.findById(userId)


        const {country, city, street} = user?.location

        if(!country || !city || !street){
            return res.status(400).json({massage:"please set the location"})
        }

        const locationData = {
            country,
            city,
            street,
        }

        const userCart = await Cart.findOne({ userId });

        if (!userCart || userCart.products.length === 0) {
            return res.status(400).json({
                message: "There is no cart for this user"
            });
        }

        const { products, total } = userCart;


        const order = await Order.create({
            userId,
            products,
            total,
            location:locationData,
            deliveryTime: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
            status: "pending",
        });

        await Cart.findOneAndUpdate({ userId },{ $set: { products: [], total: 0 } });
        
        res.status(201).json(order);

    } catch (err) {
        console.error(err);

        res.status(500).json({
        message: "Server error"
        });
    }
};

//update order status 
const updateOrder = async (req, res) => {
    try {
        const { id } = req.params;
        const { status, deliveryTime } = req.body;

        const order = await Order.findById(id);

        if (!order) {
            return res.status(404).json({ message: "Order not found" });
        }

        if (status === undefined && deliveryTime === undefined) {
            return res.status(400).json({
                message: "No update data provided"
            });
        }

        const updateFields = {};

        if (status !== undefined && status !== order.status) updateFields.status = status;


        if (deliveryTime !== undefined) {
            updateFields.deliveryTime = deliveryTime;
        }
            

        if (Object.keys(updateFields).length === 0) {
            return res.status(400).json({
                message: "No changes detected"
            });
        }
  
        Object.assign(order, updateFields);
        await order.save();

        res.json(order);

    } catch (err) {
        console.error(err);
        res.status(500).json({
            message: "Server error"
        });
    }
};


//get all orders
const getAllOrder = async (req, res) => {
    try {
        const { page = 1, limit = 5, status } = req.query;

        const filter = {};

        if (status && status !== "all") {
            filter.status = status;
        }

        const totalDocuments = await Order.countDocuments(filter);

        const orders = await Order.find(filter).sort({ createdAt: -1 }).skip((page - 1) * limit).limit(Number(limit));

        res.status(200).json({
            orders,
            totalDocuments
        });

    } catch (err) {
        console.error(err);
        res.status(500).json({
            message: "Server error"
        });
    }
};
//get all user orders
const getAllUserOrder = async (req, res) =>{
    try{
        const {userId} = req.user
        const { status } = req.query

        
        const filter = { userId };

        if (status && status !== "all") {
            filter.status = status;
        }

        const orders = await Order.find(filter).sort({ createdAt: -1 });

        res.status(200).json(orders);

    }catch(err){

        console.error(err)
        res.status(500).json({
            message: "Server error"
        });
    } 
}

//get specific order (admin and account owner only)
const getOrderById = async (req, res) => {
    try {

        const { id } = req.params;
        const { userId, role } = req.user;

        const order = await Order.findById(id);

        if (!order) {
            return res.status(404).json({
                message: "Order not found"
            });
        }

        
        if (role !== "admin" && order.userId.toString() !== userId) {
            return res.status(403).json({
                message: "Forbidden"
            });
        }

        res.json(order);

    } catch (err) {
        console.error(err);

        res.status(500).json({
            message: "Server error"
        });
    }
};

//cencel my order
const cencelMyOrder = async (req, res) =>{
    try{
        const orderId = req.params.id
        const order = await Order.findById(orderId)

        const {userId} = req.user

        if (order?.userId.toString() !== userId || order.status === "completed") {

            return res.status(403).json({
                message: "Forbidden"
            });
        }


        order.status = "cancelled";
        await order.save();

        res.status(200).json(order);

    }catch(err){
        console.error(err);

        res.status(500).json({
            message: "Server error" 
        });
    }
}



module.exports = { 
    createOrder,
    getAllUserOrder,
    updateOrder,
    getOrderById,
    getAllOrder,
    cencelMyOrder,
}



 