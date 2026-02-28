const mongoose = require('mongoose');
const bcrypt = require("bcrypt");
const sendMail = require('../utils/sendEmail');


const userSchema = new mongoose.Schema({

    username: {
        type: String,
        required: [true, "Username is required"],
        unique: true,
        minlength: [3, "Username must be at least 3 characters long"],
    },
    email:{
        type: String,
        required: [true, "Email is required"],
        unique: true,
        match: [/^\S+@\S+\.\S+$/, "Invalid email format"],
    },
    password: {
        type: String,
        required: [true, "Password is required"],
        minlength: [5, "Password must be at least 5 characters"],
    },
    location: {
        country: String,
        city: String,
        street: String,
    },
    role: {
        type: String,
        enum: ['user', 'admin'],
        default: 'user',
    },
    imgURL: {
        type: String,
        default: "/photos/users/Default.jpg",
    },
    isVerified: {
        type: Boolean,
        default: false
    },

    verificationCode: {
        type: Number
    }

}, { timestamps: true })


userSchema.pre("save", async function () {
    if (!this.isModified("password")) return;

    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
});

userSchema.methods.comparePassword = async function (candidate) {
    
    return await bcrypt.compare(candidate, this.password);
};

userSchema.methods.sendVerificationCode = async function() {
    const code = Math.floor(1000 + Math.random() * 9000);
    this.verificationCode = code;

    await this.save();
    
    // await sendMail(this.email, 'Email Verification', `Your verification code: ${code}`);
};


const User = mongoose.model('User', userSchema);

module.exports = User;


