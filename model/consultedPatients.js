//import mongoose
const mongoose = require("mongoose")

const ConsultedpatientsSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
    },
    phone: {
        type: Number,
        required: true
    },
    blood: {
        type: String,
        required: true
    },
    age: {
        type: Number,
        required: true
    }
    ,
    sex: {
        type: String,
        required: true
    }

    ,
    department: {
        type: String,
        required: true
    }
    ,
    doctor: {
        type: String,
        required: true
    }
    ,
    patientId: {
        type: Number,
        required: true
    }, report: {
        type: String,
        required: true
    }, image: {
        type: String,
        default: ""
    }, sugar: {
        type: String,
        required: true
    }, pressure: {
        type: String,
        required: true
    }, desease: {
        type: String,
        required: true
    }

})
const Consultedpatients = mongoose.model("Consultedpatients", ConsultedpatientsSchema)
module.exports = Consultedpatients