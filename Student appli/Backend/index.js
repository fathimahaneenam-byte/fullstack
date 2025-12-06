//import
const express = require("express")
require("./connection")
const stuModel = require("./models/studentModel")
var cors = require('cors')

//initalise
const app = express()

//middleware
app.use(express.json())

app.use(cors())



//api
app.get('/sample', (req, res) => {
    res.send('sample')
})
app.get('/', (req, res) => {
    res.send('hello')
})


//add api
app.post('/add', async (req, res) => {
    await stuModel(req.body).save()
    res.send('data added')
})

//view api
app.get('/view', async (req, res) => {
    var data = await stuModel.find()
    res.send(data)
})



//delete api

app.delete('/remove/:id', async (req, res) => {
    await stuModel.findByIdAndDelete(req.params.id)
    res.send('data deleted ')
})

//update api
app.put('/edit/:id', async (req, res) => {
    await stuModel.findByIdAndUpdate(req.params.id, req.body)
    res.send('data edited')
})


//port setting
app.listen(3004, () => {
    console.log('Server is running ')
})