const mongoose = require("mongoose")

const staffSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    designation: {
        type: String,
        required: true
    },
    blood: {
        type: String,
        required: true
    },
    department: {
        type: String,
        required: true
    },
    phone: {
        type: String,
        required: true
    },
    // uploadImage: {
    //     type: Array,
    //     required: true
    // }
})
const staffs = mongoose.model("staffs", staffSchema)
module.exports = staffs