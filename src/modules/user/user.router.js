
import  express  from "express";
import { getAllUser, signIn, signUp } from './user.controller.js';


const userRouter=express.Router()
userRouter.post('/signUp',signUp)
userRouter.post('/signIn',signIn)
userRouter.get('/getAllUser',getAllUser)


export default userRouter



