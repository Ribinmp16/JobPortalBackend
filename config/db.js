const mongoose = require('mongoose')

mongoose.connect(process.env.connectionString)
    .then(
        console.log("server connected")
    ).catch(err => {
        console.log("error", err);
    })