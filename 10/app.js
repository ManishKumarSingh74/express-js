const http = require('http')
const fs = require('fs')
const path = require('path')

const htmlPath = path.join(__dirname,'index.html')

const server = http.createServer((req,res)=>{
    if(req.url === '/' && req.method==='GET'){
        fs.readFile("./index.html",'utf-8',(err,data)=>{
            if(err){
                console.log(err)
            }
            else{
                res.writeHead(200,{"content-type":"text/html"})
                res.end(data)
            }
        })
    }

    else if(req.url === '/public/style.css' && req.method === "GET"){
        fs.readFile("./public/style.css",'utf-8',(err,data)=>{
            if(err){
                console.log(err)
            }
            else{
                res.writeHead(200,{"content-type":"text/css"})
                res.end(data)
            }
        })
    }
    else if(req.url === '/public/script.js' && req.method === "GET"){
        fs.readFile("./public/script.js",'utf-8',(err,data)=>{
            if(err){
                console.log(err)
            }
            else{
                res.writeHead(200,{"content-type":"text/javascript"})
                res.end(data)
            }
        })
    }
    else{
        res.writeHead(200,{"content-type":"text/plain"})
        res.end("page not found")
    }
})

server.listen(3000,()=>{
    console.log("server is running")
})


