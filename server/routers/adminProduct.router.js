const express = require('express');
const checkRole = require('../middleweres/checkRole.middleware');
const { createProduct, addExistingProduct } = require('../controllers/product.controller');


const adminProductRouter= express.Router();


adminProductRouter.post("/new",checkRole("admin"), createProduct );
adminProductRouter.post("/add",checkRole("admin"), addExistingProduct );



module.exports = adminProductRouter;