const http = require('http')
const url = require('url')
const server = http.createServer((req,res)=>{
    const urlParsed = url.parse(req.url,true)

    if(req.url === urlParsed.path){
        if(urlParsed.query.name){
            res.writeHead(200,{"content-type":"text/plain"})
            res.end(`hello ${urlParsed.query.name}`)
        }
        else{
            res.writeHead(200,{"content-type":"text/plain"})
            res.end(`hello Guest`)
        }
    }
})

server.listen(3000,()=>{
    console.log("server is running")
})