const mongoose = require('mongoose')

const jobSchema = mongoose.Schema({
    
jobTitle:String,
companyName:String,
location:String,
salary:Number,
jobType:String,
description:String,
userId:Number
})

const job = mongoose.model("job",jobSchema)

module.exports = job