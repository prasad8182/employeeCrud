const express = require('express')

const cors = require('cors')
const registerRoutings = require('./router/registerRoutings')
require('./dbconfig/dbconfig')
const app = express()
app.use(cors())
app.use(express.json())

app.use('/' , registerRoutings)

const port = 4000;
app.listen(port , ()=>{
    console.log(`Server started on teh port number ${port}`)
})