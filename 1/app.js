const express = require('express')
const path = require('path')
const app = express()

app.get('/services',(req,res)=>{
    res.sendFile(path.join(__dirname,'pages/sevices.html'))
})

app.get('/contact',(req,res)=>{
    res.sendFile(path.join(__dirname,'pages/contact.html'))
})

app.get('/about',(eq,res)=>{
    res.sendFile(path.join(__dirname,'pages/about.html'))
})

app.listen(3000,()=>{
    console.log("server is listening")
})