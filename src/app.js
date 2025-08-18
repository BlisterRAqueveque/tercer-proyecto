import express from 'express';
import { envs } from './configuration/envs.js';
import userRoute from './module/user/user.route.js';

const app = express();

app.use(express.json());

app.set('port', envs.PORT);

app.use(userRoute);

export default app;
