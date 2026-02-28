const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const authMiddleware = require('./middleweres/auth.middleware');
const cookieParser = require('cookie-parser');

// Routers
const authRouter = require('./routers/auth.router');
const userRouter = require('./routers/user.router');
const cartRouter = require('./routers/cart.router');
const orderRouter = require('./routers/order.router');
const productRouter = require('./routers/product.router');
const adminProductRouter = require('./routers/adminProduct.router');

const app = express();
require('dotenv').config();


// Middlewares
app.use(cors({
    origin:process.env.REACT_URL,
    credentials: true
}));

app.use(express.json());
app.use(cookieParser());

app.use('/api/auth', authRouter);
app.use('/api/products', productRouter);
app.use('/api/orders', authMiddleware, orderRouter);
app.use('/api/cart', authMiddleware, cartRouter);
app.use('/api/users', authMiddleware, userRouter);
app.use('/api/adminProducts', authMiddleware, adminProductRouter);
app.use("/photos", express.static("photos"));

// Test route
app.get('/test', (req, res) => {
    res.send('Hello from server!');
});
 


// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log('Connected to MongoDB');

        // Start the server after DB connection
        app.listen(process.env.PORT, () => {
            console.log(`Server is running on http://localhost:${process.env.PORT}`);
        });

    }).catch(err => {
        console.error('Error connecting to MongoDB:', err);
    }
);