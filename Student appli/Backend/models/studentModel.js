const mongoose = require('mongoose')

const schema = mongoose.Schema({
    name: String,
    age: Number,
    department: String,
    year: Number,
    

})

const studentModel = mongoose.model("student", schema)
module.exports=studentModel