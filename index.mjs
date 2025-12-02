// const express = require('express')
import express from 'express'
import mongoose from 'mongoose'
import productRouter from './routes/productRoute.mjs';
import dotenv from 'dotenv'
import userRouter from './routes/userRouter.mjs';
import cors from 'cors';


dotenv.config();
const app = express()
const port = 3000

main().catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb+srv://owaisahmedkhan:owais123@cluster0.mbgw7ps.mongodb.net/Mart');
  console.log("mongo db connected")
  // use `await mongoose.connect('mongodb://user:password@127.0.0.1:27017/test');` if your database has auth enabled
}

app.use(cors());
app.use(express.json())
app.use("/products", productRouter)
app.use("/user",userRouter)

// app.get('/', (req, res) => {
//   res.send('Hello World!')
// })

// app.get('/contact', (req, res) => {
//   res.send('Hello from Contact Page!')
// })

// app.get('/vs-code',(req,res)=>{
//     res.download('static/VSCodeUserSetup-x64-1.100.2.exe')
// })

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
