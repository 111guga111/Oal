const User = require('../models/user.model');
const Cart = require("../models/cart.model");

const path = require("path");
const fs = require("fs");

// Get all users (admin only)
const getAllUsers = async (req, res) => {
    try {

        const page = Number(req.query.page) || 1;
        const limit = Number(req.query.limit) || 20;

        const total = await User.countDocuments();

        const users = await User.find().skip((page - 1) * limit).limit(limit);

        return res.json({users, total});

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            message: 'something went wrong'
        });
    }
};

//Get specific user by id (admin only)
const getUserById = async (req, res) => {
    try {

        const user = await User.findById(req.params.id);

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        return res.status(200).json(user);

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            message: 'something went wrong'
        });
    }
};

// Update user (admin only)
const updateRole = async (req, res) => {

    try {
        const { role } = req.body

        if (req.user.userId === req.params.id) {
            return res.status(403).json({
                message: "Cannot modify your own role"
            });
        }

        if (role !== "admin") {
            return res.status(400).json({ message: "Only admin promotion allowed" });
        }
        
        
        const user = await User.findByIdAndUpdate(req.params.id, {role}, { returnDocument: 'after' });

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.json(user);

    }catch (error) {
        
        res.status(500).json({
            message: 'something went wrong'
        });
    }   
};

// change username (admin and account owner only)
const updateUsername = async (req, res) => {
    try {
        const { username } = req.body;

        const targetUser = await User.findById(req.params.id);

        if (!targetUser) {
            return res.status(404).json({ message: "User not found" });
        }

        // Allow if: - User edits own profile - Admin edits own profile - Admin edits non-admin user

        if (req.user.userId !== req.params.id && !(req.user.role === "admin" && targetUser.role !== "admin")) {
            return res.status(403).json({ message: "Not authorized" });
        }

      
        if (!username || username.length < 3) {
            return res.status(400).json({ message: "Invalid username" });
        }

     
        const existingUser = await User.findOne({ username });
        if (existingUser) {
            return res.status(400).json({ message: "Username already taken" });
        }

        const updatedUser = await User.findByIdAndUpdate(req.params.id, { username }, { returnDocument: "after" });

        if (!updatedUser) {
            return res.status(404).json({ message: "User not found" });
        }

        return res.json(updatedUser);

    } catch (error) {
        return res.status(500).json({ message: "Something went wrong" });
    }
};

// Update user location (account owner only)
const updateLocation = async (req, res) => {
    try {
        const { country, city, street } = req.body;
        const { userId } = req.user;

      
        if (!city || !country || !street) {
            return res.status(400).json({ message: "City and country and street are required" });
        }

        const updatedUser = await User.findByIdAndUpdate(userId,{ $set: { location: {country, city, street} } },{ returnDocument: "after" });

        if (!updatedUser) {
            return res.status(404).json({ message: "User not found" });
        }

        res.status(200).json({
            message: "Location updated successfully",
            user: updatedUser
        });

    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
};

// Delete user (admin and account owner only)
const deleteUser = async (req, res) => {
    try {

        const targetUser = await User.findById(req.params.id);

        if (!targetUser) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        // Allow: - Delete own account - Admin deleting non-admin users
        if (req.user.userId !== req.params.id && targetUser.role === "admin") {
    
            return res.status(403).json({
                message: "Not authorized"
            });
        }

        // Delete image when account gets deleted
        if (targetUser.imgURL && !targetUser.imgURL.includes("Default.jpg")) {

            const filename = path.basename(targetUser.imgURL);

            const imagePath = path.join(__dirname, "../photos/users", filename);

            if (fs.existsSync(imagePath)) {

                fs.unlink(imagePath, (err) => {
                    
                    if (err) console.log("Image delete error:", err);
                });
            }
        }

        // Delete related cart first
        await Cart.deleteOne({ userId: req.params.id });

        await User.findByIdAndDelete(req.params.id);

        if (req.user.userId === req.params.id) {
            res.clearCookie("token");
        }

        return res.json({
            message: "User deleted successfully"
        });

    } catch (error) {
        return res.status(500).json({
            message: 'something went wrong'
        });
    }
};

// Save given picture to backend
const uploadUserImage = async (req, res) => {
    try {
        const userId = req.params.userId;

        if (!req.file) {
            return res.status(400).json({ message: "No image uploaded" });
        }

        const newImageUrl = `/photos/users/${req.file.filename}`;

        const user = await User.findById(userId);

        if (user?.imgURL && !user.imgURL.includes("Default.jpg")) {

            const oldPath = path.join(__dirname, "../photos/users", path.basename(user.imgURL));

            if (fs.existsSync(oldPath)) {
                fs.unlinkSync(oldPath);
            }
        }

    
        await User.findByIdAndUpdate(userId, {
            imgURL: newImageUrl
        });

        res.json({ imageUrl: newImageUrl });

    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Upload failed" });
    }
};





module.exports = {
    getAllUsers,
    getUserById,
    updateRole,
    updateUsername,
    updateLocation,
    deleteUser,
    uploadUserImage,
};


