import express from 'express'
import { dbConnection } from './DataBase/dbConnection.js'
import testRouter from './src/modules/test/test.router.js'
import cors from 'cors'
import userRouter from './src/modules/user/user.router.js';


const app = express()
const port = 3001


dbConnection()

app.use(cors())
app.use(express.json())
app.use('/users',userRouter)
app.use('/tests',testRouter)


app.get('/', (req, res) => res.send('Hello World!'))
app.listen(port, () => console.log(`Example app listening on port ${port}!`))