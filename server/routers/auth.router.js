const express = require('express');
const { loginUser, createUser, getToken, logout, verifyEmail } = require('../controllers/auth.controller');

const authRouter = express.Router();


authRouter.get('/me', getToken)

authRouter.post('/register', createUser);
authRouter.post('/login', loginUser);
authRouter.post('/logout', logout)
authRouter.post('/verifyEmail', verifyEmail);



module.exports = authRouter;  



