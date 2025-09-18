import 'dotenv/config'
import express from 'express'


const app = express()

app.get('/')

app.listen(process.env.PORT)