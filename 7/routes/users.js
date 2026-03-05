const express = require('express')
const router = express.Router()

const users =[
    {
        "id":"1",
        "username":"admin",
        "password":"443635"
    },
    {
        "id":"2",
        "username":"root",
        "password":"rot35"
    },
    {
        "id":"3",
        "username":"admin234",
        "password":"hfdhjbd"
    }
]

router.get('/users',(req,res)=>{

    res.send(users)

})

router.get('/users/:id',(req,res)=>{
    const {id} = req.params
    const usr = users.find((u)=>u.id === id)
    if(usr){
        res.send(usr)
    }
})

module.exports = router