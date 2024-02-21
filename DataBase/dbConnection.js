import mongoose from "mongoose";



export const dbConnection=()=>{
    mongoose.connect(process.env.DB_Connection).then(()=>{
    console.log('database connecteddddddd');
}).catch((err)=>{
    console.log('error in db');                                                                                                    
})            
}

