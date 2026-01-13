//import express
const express=require("express")
const jwtMiddleware=require("./middleware/jwtMiddleware")

const userController = require("./Controller/userController")
const { patientBookingController, getPatientBookingController, approvePatientsController, getBookingStatusController, addPatientController, addConsultedPatientController } = require("./Controller/patientController")
const multerConfig=require("./middleware/multerMiddleware")
const patientController=require("./Controller/patientController")
const { addStaffController, getStaffController, deleteStaffController } = require("./Controller/staffController")


//create router class - create instance
const routes=new express.Router()


//set path to user register
routes.post("/register",userController.registerController)

//set path to user login
routes.post("/login",userController.loginController)

//add patient
routes.post("/book-patient",patientBookingController)

//------------------user-------------------

// get booking patients
routes.get("/booking-patients",getPatientBookingController)



// get bookingstatus
routes.get("/booking-status",getBookingStatusController)

//----------------------ADMIN--------------------------
//approve patients by admin
routes.put("/approve-patients/:id",approvePatientsController)

routes.post("/add-patients", multerConfig.single("image"),addConsultedPatientController)
// multerConfig.single("image"),addPatientController

//get consulted patients
routes.get("/get-patients",patientController.getConsultedPatientsController)

//delete consulted patients
routes.delete("/delete-patients/:id",patientController.deleteConsultedPatientsController)

//get consulted patients
routes.get("/view-patients/:id", patientController.getAParticluarPatientController)

//get user profile
routes.get("/get-profile", patientController.getUserProfileDataController)

//add staffs
routes.post("/add-staffs",addStaffController)

//get staffs
routes.get("/get-staffs",getStaffController)

//delete staffs
routes.delete("/delete-staffs/:id",deleteStaffController)

//edit profile
routes.put("/edit-profile",jwtMiddleware,userController.updateProfileController)

//edit profile
routes.post("/add-enquiry",patientController.addEnquiryController)


//edit profile
routes.get("/add-enquiry",patientController.getEnquiriesController)


//export
module.exports=routes