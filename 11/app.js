const http = require('http')

let arr = []

const server = http.createServer((req,res)=>{
    if(req.url ==='/notes' && req.method ==='POST'){
        let body = ''
        req.on('data',(chunk)=>{
            body+=chunk.toString()
        })

        req.on('end',()=>{
            const data = JSON.parse(body)
            arr.push(data)
            res.end("notes added")
        })
    }
    else if(req.url ==='/notes' && req.method === 'GET'){
        res.writeHead(200,{"content-type":"application/json"})
        res.end(JSON.stringify(arr))
    }
})

server.listen(3000,()=>{
    console.log("server is listening")
})