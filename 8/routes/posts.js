const express = require('express')
const postRouter = express.Router()

const posts = [
    {
        "id":"1",
        "posts":"hello"
    },
    {
        "id":"2",
        "posts":"deaibfiub"
    },
    {
        "id":"3",
        "posts":"ewfhbhbfrh"
    },
    {
        "id":"4",
        "posts":"helldsbhkbhjo"
    },
]


postRouter.get('/posts',(req,res)=>{
    res.send(posts)
})

postRouter.get('/posts/:postId',(req,res)=>{
    const {postId} = req.params
    const post = posts.find((p)=>p.id === postId)
    res.send(post)
    
})

module.exports = postRouter