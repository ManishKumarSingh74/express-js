const express = require('express')
const userRouter = require('./routes/users')
const app = express()

app.use('/api',userRouter)

app.listen(3000,()=>{
    console.log("server is started")
})