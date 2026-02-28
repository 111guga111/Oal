const express = require('express');
const checkRole = require('../middleweres/checkRole.middleware');
const { getAllUsers, getUserById, deleteUser, updateRole, updateUsername, updateLocation, uploadUserImage } = require('../controllers/user.controller');
const upload = require('../middleweres/upload');

const userRouter = express.Router();



userRouter.get('/getUsers', checkRole('admin'), getAllUsers);
userRouter.get('/:id', checkRole('admin'), getUserById);

userRouter.patch('/role/:id', checkRole('admin'), updateRole);
userRouter.patch('/name/:id', updateUsername)
userRouter.patch("/location", updateLocation)

userRouter.delete('/:id', deleteUser);

userRouter.put('/uploadAvatar/:userId', upload("photos/users").single("image"), uploadUserImage )




module.exports = userRouter;