const http = require('http')
const server = http.createServer((req,res)=>{
    if(req.url==='/time-check'){
        const time = new Date()
        if(time.getHours()<12){
            res.writeHead(302,{'location':"/morning"})
            res.end()
        }
        else{
            res.writeHead(302,{'location':"/evening"})
            res.end()
        }
    }
    else if(req.url === '/morning'){
        res.writeHead(200,{"content-type":"text/plain"})
        res.end("Good Morning")
    }
    else if(req.url === '/evening'){
        res.writeHead(200,{"content-type":"text/plain"})
        res.end("Good Evening")
    }

})

server.listen(3000,()=>{
    console.log("server is listening")
})