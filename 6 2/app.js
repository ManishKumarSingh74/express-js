const express = require('express')
const app = express()

const users = [
  { id: '101', name: 'Alice', age: 25 },
  { id: '102', name: 'Bob', age: 30 },
  { id: '103', name: 'Charlie', age: 22 }
];

app.get('/user/:id',(req,res)=>{
    const {id} = req.params
    const user = users.find((u)=>u.id===id)
    if(user){
        res.send(user)
    }
    else{
        res.status(404).send({ message: "User not found" })
    }
})

app.listen(3000,()=>{
    console.log("server is started")
})