const express = require('express')
const app = express()
const commentRouter = require('./routes/comments')
const postRouter = require('./routes/posts')

app.use('/api',commentRouter)
app.use('/api',postRouter)


app.listen(3000,()=>{
    console.log("server is running")
})