const mongoose = require('mongoose')

const loginSchema = mongoose.Schema({
      username: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true

    },
    password: {
        type: String,
        required: true
    }
})

const login = mongoose.model("login",loginSchema)

module.exports = login