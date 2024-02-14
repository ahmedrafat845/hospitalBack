import mongoose from "mongoose";



export const dbConnection=()=>{
    mongoose.connect('mongodb+srv://ahmedrafat12:ahmedrafat12345@cluster0.mnfstos.mongodb.net/TestandLogin').then(()=>{
    console.log('database connecteddddddd');
}).catch((err)=>{
    console.log('error in db');                                                                                                    
})            
}

