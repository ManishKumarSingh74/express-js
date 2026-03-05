const express = require('express')

const app = express()

app.get('/greet',(req,res)=>{
    console.log(req.query)
    if(req.query.lang==='en'){
        res.send('Hello')
    }
    else if(req.query.lang==='fr'){
        res.send('Bonjour')
    }
    else if(req.query.lang==='hi'){
        res.send('Namaste')
    }
    else{
        res.send('Hello (Default)')
    }
    
})

app.listen(3000,()=>{
    console.log("server is started")
})