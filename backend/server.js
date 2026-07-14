const express = require("express")
const cors = require('cors')
const pool = require('./db')
require('dotenv').config()
const app = express()


app.use(cors())
app.use(express.json())


app.post('/api/register',(req, res)=>{
    const { name , email , password , emergency, phone } = req.body
    console.log(
        'received data form front end', name, email, phone, emergency
    )
    res.status(200).json({
        message: 'Account created successfully',
        user:{name, email}
    })
})
app.get('/test' ,async (req, res)=>{
    try{
        const result = await pool.query("select now()")
        res.json({message: 'database is connected`'})
    }catch(err){
        console.log(err.message)
        res.status(500).send('server error')
    }
})

const PORT = process.env.PORT || 5000

app.listen(PORT , ()=>{
    console.log("server is running on ",PORT)
})