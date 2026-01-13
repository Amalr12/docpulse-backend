const mongoose = require("mongoose")

const enquirySchema = new mongoose.Schema({
    fullname: {
        type: String,
        required: true
    },
    phone: {
        type: Number,
        required: true
    },
    email: {
        type: String,
        required: true
    },
    
    message: {
        type: String,
        required: true
    },
    // uploadImage: {
    //     type: Array,
    //     required: true
    // }
})
const enquiry = mongoose.model("enquiry", enquirySchema)
module.exports = enquiry