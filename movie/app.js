const http = require('http')
const { json } = require('stream/consumers')
const url = require('url')
const fs = require('fs').promises
const server = http.createServer(async(req,res)=>{
    const parsedUrl = url.parse(req.url,true)
    if(parsedUrl.pathname==='/movies' && req.method==='GET'){
        const {genre,year} = parsedUrl.query
        const movieData =await fs.readFile('./movie.json','utf-8')
        const parsedMovie = JSON.parse(movieData)

        const years = year.split(',').map((y)=>parseInt(y))
        console.log(parsedMovie)


        const filter = parsedMovie.filter((m)=>{
            const gen = m.genre === genre
            const yr = years.includes(m.year)

            return gen && yr
        })

        res.writeHead(200,{"content-type":"application/json"})
        res.end(JSON.stringify(filter))
    }
})

server.listen(3000,()=>{
    console.log("server is listening")
})

