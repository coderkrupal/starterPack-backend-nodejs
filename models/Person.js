const mongoose = require('mongoose');

const PersonSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    age: {
        type: Number,
        required: true
    },
    work: {
        type: String,
        enum: ["chef", "manager", "waiter"],
        required: true,
        lowercase: true
    },
    mobile: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    adress: {
        type: String
    },
    salary: {
        type: Number,
        required: true
    }
});

const Person = mongoose.model('Person', PersonSchema)

module.exports = Person  