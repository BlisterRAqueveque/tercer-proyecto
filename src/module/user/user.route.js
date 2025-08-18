import { Router } from 'express';
import { userController } from './user.controller.js';
import { createUser } from './schema/user.schema.js';
import { validate } from '../../middlewares/validator.middleware.js';
import { loginUser } from './schema/login.schema.js';

const userRoute = Router();

userRoute.post('/register', validate(createUser), userController.register);
userRoute.post('/login', validate(loginUser), userController.login);

export default userRoute;
