

import jwt from "jsonwebtoken"
import { userModel } from './../../../DataBase/models/user.model.js';
import bcrypt from 'bcryptjs';



export const signUp=async(req,res)=>{
    const {age,name,email,password}=req.body
    const user=await userModel.findOne({email})
   if(user){
    res.json({message:'the email is already used'})
   }else{
    bcrypt.hash(password, 8, async function(err, hash) {
        await userModel.insertMany({age,name,email,password:hash})
        res.json({message:"success"})
        // Store hash in your password DB.
    });
   }   
}

export const getAllUser=async (req,res)=>{
    let user=await userModel.find()
    res.json({messege:"success" ,user}) 
}

export const signIn=async(req,res)=>{
    const {email,password}=req.body
    const user=await userModel.findOne({email})
    if(user){
        const match = await bcrypt.compare(password, user.password);
        if(match){
            let token=jwt.sign({age:user.age,email:user.email,name:user.name,role:user.role,userId:user._id},'ahmedrafat12')
            res.json({message:"success",token})


        }else{
            res.json({message:"Password Incorrect"})
        }
    }else{
        res.json({message:"Account Not Found"})
    }

}

