const http = require('http')
const querystring = require('querystring')

const server = http.createServer((req,res)=>{
    if(req.url=== '/form'){
        if(req.method === 'GET'){
            res.writeHead(200,{"content-type":"text/html"})
            res.end(`
                <!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
</head>
<body>
    <form action="/form" method="post" enctype="application/x-www-form-urlencoded">
        Name : <input type="text" name="name"> <br>
        Email : <input type="email" name="email"><br>
        <button type="submit">Submit</button>
    </form>
</body>
</html>
                `)
        }

        else if(req.method==='POST'){
            let body = ''
            req.on('data',(chunk)=>{
                body+=chunk.toString()
            })
            req.on('end',()=>{
                const parsedData = querystring.parse(body)
                const {name,email} = parsedData
                res.writeHead(200,{"content-type":"text/plain"})
                res.end(`Thank you, ${name}. Your email is ${email}`)
            })
        }
    }
})

server.listen(3000,()=>{
    console.log("server is listening")
})