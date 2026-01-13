const patients = require("../model/patientModel")
const consultedPatients = require("../model/consultedPatients");
const enquiry = require("../model/enquiry");
const Consultedpatients = require("../model/consultedPatients");
// const Consultedpatients = require("../model/consultedPatients");
//  const jwt=require("jsonwebtoken")

exports.patientBookingController = async (req, res) => {
    console.log(`Inside controller`);
    //  res.status(200).json("request recieved")
    //  console.log("req body",req.body);


    const { fullName, email, phone, blood, age, sex, date, department, doctor, time, status } = req.body
    console.log(fullName, email, phone, blood, age, sex, date, department, doctor, time, status);

    console.log(req.file);
    // const uploadImage = req.file.filename
    console.log(req.payload);

    try {
        const newPatient = await patients({
            fullName, email, phone, blood, age, sex, date, department, doctor, time, status
        })
        await newPatient.save()
        res.status(200).json(newPatient)

    } catch (error) {
        res.status(500).json(error)
    }
}

//get all booking patients

exports.getPatientBookingController = async (req, res) => {
    try {
        const getAllBookings = await patients.find().sort({ _id: -1 })
        res.status(200).json(getAllBookings)
    } catch (error) {
        res.status(500).json(error)
    }
}

//approve patients booking

exports.approvePatientsController = async (req, res) => {
    const { id } = req.params
    try {
        const approvePatient = await patients.findByIdAndUpdate({ _id: id }, { status: "Approved" }, { new: true }).sort({ _id: -1 })
        res.status(200).json(approvePatient)

    } catch (error) {
        res.status(500).json(error)
    }
}

exports.getBookingStatusController = async (req, res) => {



    try {
        const getBookingUpdate = await patients.find()
        res.status(200).json(getBookingUpdate)
    } catch (error) {
        res.status(500).json(error)
    }
}

exports.addConsultedPatientController = async (req, res) => {
    const { patientId, name, age, sex, phone, email, blood, doctor, department, sugar, pressure, report, desease } = req.body
    const image = req.file ? req.file.filename : "";
    console.log(req.file);
    console.log(patientId, name, age, sex, phone, email, blood, doctor, department, sugar, pressure, report, desease,image);
    console.log("inside add patient controller");
    console.log("req recieved");

    try {
        const addPatients = new Consultedpatients({
            patientId, name, age, sex, phone, email, blood, doctor, department, sugar, pressure, report, desease, image
        })
        await addPatients.save()
        res.status(200).json(addPatients)
    } catch (error) {
        res.status(500).json(error)
    }



}

exports.getConsultedPatientsController = async (req, res) => {
    try {


        const getAllPatients = await consultedPatients.find().sort({ _id: -1 })
        res.status(200).json(getAllPatients)

    } catch (error) {
        res.status(500).json(error)
    }
}

exports.deleteConsultedPatientsController = async (req, res) => {
    const { id } = req.params
    try {
        await consultedPatients.findByIdAndDelete({ _id: id })
        res.status(200).json(`Patient Deleted`)
    } catch (error) {
        res.status(500).json(error)
    }

}

exports.getAParticluarPatientController = async (req, res) => {
    const { id } = req.params
    try {
        const particularPatient = await consultedPatients.findOne({ _id: id })
        res.status(200).json(particularPatient)
    } catch (error) {
        res.status(500).json(error)
    }
}

exports.getUserProfileDataController = async (req, res) => {
    try {
        const getProfile = await consultedPatients.find()
        res.status(200).json(getProfile)
    } catch (error) {
        res.status(500).json(error)
    }
}

//add enquiry

exports.addEnquiryController = async (req, res) => {
    const { fullname, phone, email, message } = req.body
    console.log(fullname, phone, email, message);

    try {


        const newEnquiry = await enquiry({
            fullname, phone, email, message
        })

        await newEnquiry.save()


        res.status(200).json(newEnquiry)
    } catch (error) {
        res.status(500).json(error)
    }
}

//get enquiries

exports.getEnquiriesController = async () => {
    const { id } = req.params
    try {
        const getEnquiries = await enquiry.find().sort({ id: -1 })
        res.status(200).json(getEnquiries)
    } catch (error) {
        res.status(500).json(error)
    }
}