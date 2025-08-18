import { Router } from 'express';
import { userController } from './user.controller.js';
import { createUser } from './schema/user.schema.js';
import { validate } from '../../middlewares/validator.middleware.js';
import { loginUser } from './schema/login.schema.js';
import authMiddleware from '../../middlewares/auth.middleware.js';

const userRoute = Router();

userRoute.post('/register', validate(createUser), userController.register);
userRoute.post('/login', validate(loginUser), userController.login);
userRoute.get('/users', authMiddleware, userController.findAll);

export default userRoute;
