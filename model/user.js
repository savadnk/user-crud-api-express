// const { default: types } = require('mime/types/standard.js');
let mongoose = require('mongoose')

let userSchema = new mongoose.Schema({
    name: { type: String, required: true},
    email: { type: String, required: true, unique: true },
    age: { type: Number, required: true}
});

module.exports = mongoose.model('user', userSchema)