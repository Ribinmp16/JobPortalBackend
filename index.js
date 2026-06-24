require('dotenv').config()

const express = require('express')
const router= require("./router/jobrouter")
require('./config/db')

const server = express()
server.use(express.json())
server.use(router)

server.get('/',(req,res)=>{
    res.json({message:"welcome to the server"})
})

server.listen(process.env.Port,()=>{
    console.log("Server running in the port");   
})