//import mongoose
const mongoose=require("mongoose")

const patientSchema = new mongoose.Schema({
    fullName: {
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
    date: {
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
    time: {
        type: String,
        required: true
    },
     status:{
        type : String,
        default : "Pending"
    }
    // ,
    // userMail: {
    //     type: String,
    //     required: true
    // }
  
})
const patients = mongoose.model("patients", patientSchema)
module.exports = patients

// const patients = mongoose.model("patients", patientSchema)
// module.exports = patients