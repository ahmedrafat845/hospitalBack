import express from "express";
import { addHospital, getAllHospitals } from "./hospitall.controller.js";


const hospitallRouter=express.Router()

hospitallRouter.post('/addHospital',addHospital)
hospitallRouter.get('/getAllHospitals',getAllHospitals)

export default hospitallRouter