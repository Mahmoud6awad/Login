import express from 'express';

import  userAuth from '../middelware/user-Auth.js';

import { getUserData } from '../controllers/user-Controller.js';

const userRouter = express.Router();
userRouter.get('/data', userAuth , getUserData);
export default userRouter;