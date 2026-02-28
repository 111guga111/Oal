const path = require("path");
const fs = require("fs");
const Product = require("../models/product.model");



// Get all products form product collection
const getAllProducts = async (req, res) => {
    try {

        const category = req.query.category;
        const search = req.query.search;

        const page = Number(req.query.page) || 1;
        const limit = Number(req.query.limit) || 20;

        const query = {};

        if ( category && category !== "all" ) {
            query.category = category;
        }
        
        if( search ){
            //$regex filters by if it includes
            //$options helps us control how we search it, in this case, 'i' means it will be case insensitive
            query.name = { $regex: search, $options: "i" };
        }

        const total = await Product.countDocuments(query);

        const products = await Product.find(query).skip((page - 1) * limit).limit(limit);

        return res.status(200).json({
            products,
            total
        });

    } catch (err) {
        console.error(err);

        return res.status(500).json({
            message: "Server error"
        });
    }
};

// Get specific product by id
const getProductById = async (req, res) => {
    try {
        const { id } = req.params;

        const product = await Product.findById(id);

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.json(product);

    } catch (err) {
        console.error(err);
        res.status(500).json({
            message: "Server error"
        });
    }
};

// Add product (admin only)
const createProduct = async (req, res) => {
    try {

        const { name, price, category, description, stock } = req.body;

        if (!name || !price ) {
            return res.status(400).json({
                message: "Name and price are required"
            });
        }

        const product = await Product.create({
            name,
            price,
            description,
            category,
            stock
        });

        return res.status(201).json(product);

    } catch (error) {
        return res.status(500).json({
            message: "Something went wrong"
        });
    }
};

// Update product (admin only)
const updateProduct = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, price, stock } = req.body;

        const product = await Product.findById(id);

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        if (name === undefined && price === undefined && stock === undefined) {
            return res.status(400).json({
                message: "No update data provided"
            });
        }

        const updateFields = {};

        if (name !== undefined ) updateFields.name = name;

        if (price !== undefined ) updateFields.price = price;

        if (stock !== undefined ) updateFields.stock = stock;

        
        Object.assign(product, updateFields);
        await product.save();

        res.json(product);

    } catch (err) {
        console.error(err);
        res.status(500).json({
            message: "Server error"
        });
    }
};

// Increase stock of product (admin only)
const addExistingProduct = async (req, res) => {
    try {

        const { productId, quantity } = req.body;

        if (!productId || !quantity || quantity <= 0) {
            return res.status(400).json({
                message: "Invalid input"
            });
        }

        const product = await Product.findByIdAndUpdate(productId,{ $inc: { stock: quantity } },{ returnDocument: "after" });

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        return res.json(product);

    } catch (error) {
        return res.status(500).json({
            message: "Something went wrong"
        });
    }
};

// Delete Product (admin only)
const deleteProduct = async (req, res) => {
    try {

        const { id } = req.params;

        const product = await Product.findById(id);

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        // Delete product image when product is deleted
        if (product.imgURL && !product.imgURL.includes("Default.jpg")) {

            const filename = path.basename(product.imgURL);

            const imagePath = path.join(__dirname, "../photos/products", filename);

            if (fs.existsSync(imagePath)) {

                fs.unlink(imagePath, (err) => {
                    
                    if (err) console.log("Image delete error:", err);
                });
            }
        }

        await Product.findByIdAndDelete(id);

        res.json({
            message: "Product deleted successfully"
        });

    } catch (err) {
        console.error(err);
        res.status(500).json({
            message: "Server error"
        });
    }
};


// Upload Product images
const uploadProductImage = async (req, res) => {
  try {
    const productId = req.params.productId;

    if (!req.file) {
        return res.status(400).json({ message: "No image uploaded" });
    }

    
    const newImageUrl = `/photos/products/${req.file.filename}`;

 
    const product = await Product.findById(productId);

    if (!product) {
        return res.status(404).json({ message: "Product not found" });
    }

   
    if (product.imgURL && !product.imgURL.includes("Default.jpg")) {

        const oldPath = path.join(__dirname, "../photos/products", path.basename(product.imgURL));

        if (fs.existsSync(oldPath)) {
            fs.unlinkSync(oldPath);
        }
    }

    
    await Product.findByIdAndUpdate(productId, {
        imgURL: newImageUrl
    });

    res.json({ imageUrl: newImageUrl });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Upload failed" });
  }
};



module.exports = {
    getAllProducts,
    createProduct,
    addExistingProduct,
    getProductById,
    updateProduct,
    deleteProduct,
    uploadProductImage,
}
