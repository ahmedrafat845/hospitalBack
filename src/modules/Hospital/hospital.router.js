import express from "express";
import { addHospital, getAllHospitals } from "./hospitals.controller.js";

const hospitalRouter=express.Router()

hospitalRouter.post('/addHospital',addHospital)
hospitalRouter.get('/getAllHospitals',getAllHospitals)

export default hospitalRouter