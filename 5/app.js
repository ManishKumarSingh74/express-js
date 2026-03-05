const express = require('express')
const app = express()

app.get('/blog/:year/:month/:slug',(req,res)=>{
    console.log(req.params)
    res.send(`Viewing blog post:${req.params.slug}  
Published: ${req.params.month}, ${req.params.year}`)
})

app.listen(3000,()=>{
    console.log("server is started")
})