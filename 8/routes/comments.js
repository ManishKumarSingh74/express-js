const express = require('express')
const commentRouter = express.Router()

const comments = [
    {
        "id":"1",
        "comment":"comment1"
    },
    {
        "id":"2",
        "comment":"comment1"
    },
    {
        "id":"3",
        "comment":"comment1"
    },
    {
        "id":"4",
        "comment":"comment1"
    },
]


commentRouter.get('/comments',(req,res)=>{
    res.send(comments)
})

commentRouter.get('/comments/:commentId',(req,res)=>{
    const {commentId} = req.params
    const comment = comments.find((c)=>c.id === commentId)
    res.send(comment)
})

module.exports = commentRouter