import 'dotenv/config'
import express from 'express'


const app = express()

app.get('/', (req,res)=>{
    return res.send ('porta funcionando')
})

app.listen(process.env.PORT)