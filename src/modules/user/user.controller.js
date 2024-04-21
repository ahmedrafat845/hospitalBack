
import jwt from "jsonwebtoken"
import { userModel } from './../../../DataBase/models/user.model.js';
import bcrypt from 'bcryptjs';



export const signUp=async(req,res)=>{
    const {phoneNum,id,name,email,password}=req.body
    const user=await userModel.findOne({email})
   if(user){
    res.status(400).json({message:'the email is already used'})
   }else{
    bcrypt.hash(password, Number(process.env.Round), async function(err, hash) {
        await userModel.insertMany({phoneNum,id,name,email,password:hash})
        res.status(201).json({message:"success"})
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
            let token=jwt.sign({email:user.email,name:user.name,role:user.role,userId:user._id},process.env.secretKey)
            res.status(201).json({message:"success",token})


        }else{
            res.status(400).json({message:"Password Incorrect"})
        }
    }else{
        res.status(500).json({message:"Account Not Found"})
    }

}


