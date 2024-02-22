
import { hospitalModel } from './../../../DataBase/models/Hospital.model.js';


const addHospital= async (req,res)=>{
    const { title ,availableBed ,numOfBed,burn,ambulance}=req.body
    await hospitalModel.insertMany({title,availableBed,numOfBed,burn,ambulance})
    res.json({message:"succeesssssss"})
}
const getAllHospitals=async (req,res)=>{
    let hospitals=await hospitalModel.find()
    res.json({messege:"success" ,hospitals}) 
}



export{
    addHospital,
    getAllHospitals
}

