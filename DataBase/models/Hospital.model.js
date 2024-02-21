import mongoose from "mongoose";



const hospitalSchema=new mongoose.Schema({
    title:String,
    availableBed:Number,
    numOfBed:Number,
    burn:Boolean,
    ambulance:Boolean

})
export const hospitalModel=mongoose.model('hospital',hospitalSchema)