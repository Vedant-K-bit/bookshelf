const mongoose = require('mongoose')

const schema = new mongoose.Schema({
    title : String,
    author : String,
    page : Number
})

const model = mongoose.model('book', schema)

module.exports = model
