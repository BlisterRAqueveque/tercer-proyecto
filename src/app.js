import express from 'express';
import { envs } from './configuration/envs.js';
import userRoute from './module/user/user.route.js';
//! Tengan cuidado de no importar passport desde passport!!
import passport from './configuration/passport.js';

const app = express();

app.use(express.json());

app.use(passport.initialize());

app.set('port', envs.PORT);

app.use(userRoute);

export default app;
