const Cart = require('../models/cart.model');
const User = require('../models/user.model');
const jwt = require('jsonwebtoken');


// Create a new user
const createUser = async (req, res) => {
    try {
        const { username, email, password } = req.body;

        const newUser = new User({
            username,
            email,
            password
        });

        await newUser.sendVerificationCode();

        await newUser.save();

        res.status(201).json(`account "${newUser.username}" created successfully`);
    } catch (error) {
        console.error(error);

        if (error.code === 11000) {
            return res.status(400).json({
                message: "Account already exists"
            });
        }

        res.status(500).json({
            message: error.message
        });
    }
};

// Login to existing user
const loginUser = async (req, res) => {

    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });
        

        if (!user) {
            return res.status(401).json({
                message: "Invalid credentials"
            });
        }

        const { isVerified } = user

        if (!isVerified){
            return res.status(403).json({
                message: "Not Verified"
            });
        }

        const isMatch = await user.comparePassword(password);

        if (!isMatch) {
            return res.status(401).json({
                message: "Invalid credentials"
            });
        }

        // Generate JWT token
        const token = jwt.sign(
            {
                userId: user._id,
                role: user.role,
            },

            //secret key that i gave to token to sign it and verify it later
            process.env.JWT_SECRET,

            { expiresIn: '1d' }
        );

        res.cookie('token', token, {
            httpOnly: true,
        });


        let cart = await Cart.findOne({ userId: user._id });

        if (!cart) {
            await Cart.create({
                userId: user._id,
                products: [],
                total: 0
            });
        }

        res.status(200).json({
            message: "Login successful",
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: 'Server error'
        });
    }
};

//Get token to later send to user
const getToken = async(req, res) =>{
    try{
        //reach token from cookies
        const token = req.cookies.token

        if(!token){
            return res.status(401).json({ message: "Unauthorized" });
        }

        //decode the toekn to then verify
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        const user = await User.findById(decoded.userId)

        if(!user){
            return res.status(404).json({ message: "User not found" });
        }

        res.status(200).json({user})


    }catch(err){

        console.error(err)
    }
};

//Log out from existing user
const logout = async(req, res) =>{

    res.clearCookie('token',{
        httpOnly: true,
    })

    res.status(200).json({ message: "Logged out" });
};

const verifyEmail = async(req, res) =>{
    try{
        const { code } = req.body
        
        const user = await User.findOne({ verificationCode: code })

        if(!user){
            return res.status(400).json({message:'Invalid varification'});
        };
        

        user.isVerified = true;
        user.verificationCode = null;

        await user.save()


        res.json({message:"Email Varified"})

    }catch(err){

        res.status(500).json({ message: err })
    }
};


module.exports = {
    createUser,
    loginUser,
    getToken,
    logout,
    verifyEmail,
};