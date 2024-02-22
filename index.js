import express from 'express'
import { dbConnection } from './DataBase/dbConnection.js'
import cors from 'cors'
import userRouter from './src/modules/user/user.router.js';

import dotenv from 'dotenv';
import hospitallRouter from './src/modules/hospitall/hospitall.router.js';





dotenv.config();


const app = express()
const port = 3000


dbConnection()

app.use(cors())
app.use(express.json())
app.use('/users',userRouter)
app.use('/hospitals',hospitallRouter)


app.get('/', (req, res) => res.send('Hello World!'))
app.listen(port, () => console.log(`Example app listening on port ${port}!`))