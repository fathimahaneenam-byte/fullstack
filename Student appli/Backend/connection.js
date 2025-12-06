const mongoose = require('mongoose');

mongoose.connect("mongodb+srv://haneena:haneena@cluster0.rxfmgyo.mongodb.net/?appName=Cluster0")
    .then(()=> {
    console.log("connected")
    })
    .catch((err) => {
        console.log(err)
    })