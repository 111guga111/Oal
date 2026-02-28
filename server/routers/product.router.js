const express = require('express');
const { getAllProducts, getProductById, updateProduct, createProduct, deleteProduct, uploadProductImage } = require('../controllers/product.controller');
const checkRole = require('../middleweres/checkRole.middleware');
const authMiddleware = require('../middleweres/auth.middleware');
const upload = require('../middleweres/upload');

const productRouter = express.Router();



productRouter.get('/', getAllProducts);
productRouter.get('/:id', getProductById);

productRouter.patch('/:id', authMiddleware, checkRole('admin'), updateProduct);

productRouter.post("/", authMiddleware, checkRole('admin'), createProduct);

productRouter.delete("/:id", authMiddleware, checkRole('admin'), deleteProduct);

productRouter.put("/uploadImage/:productId", upload("photos/products").single("image"), uploadProductImage );





module.exports = productRouter