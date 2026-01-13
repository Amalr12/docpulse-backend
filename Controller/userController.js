const users = require("../model/userModel");

const jwt = require("jsonwebtoken")

//register
exports.registerController = async (req, res) => {
    //logic
    const { username, password, email } = req.body
    console.log(username, password, email);
    // res.status(200).json("Register Request Success")
    try {
        const existingUser = await users.findOne({ email })
        if (existingUser) {
            res.status(406).json("User already exist")
        } else {
            const newUser = new users({
                username,
                email,
                password
            })
            await newUser.save(
                res.status(200).json(newUser)
            )
        }
    } catch (error) {
        res.status(500).json(error)
    }

}
//login

exports.loginController = async (req, res) => {
    console.log("Inside Login Controller");

    const { password, email } = req.body
    console.log(password, email);

    try {
        const existingUser = await users.findOne({ email })
        if (existingUser) {
            if (existingUser.password == password) {
                const token = jwt.sign({ userMail: existingUser.email }, process.env.secretKey)
                res.status(200).json({ existingUser, token })
            } else {
                res.status(406).json("incorrect credentials")
            }
        } else {
            res.status(403).json("please register")
        }

    } catch (error) {
        res.status(500).json(error)
    }



}
// exports.addPatientController=async()=>{

// }
//update profile

exports.updateProfileController = async (req, res) => {
    console.log("req.body:", req.body);
    const userMail = req.payload
    console.log(userMail);
    const { username, password } = req.body
    console.log(username, password);

    // pro=req.file ?req.file.filename : profile

    try {
      
        
        const updateProfile = await users.findOneAndUpdate({ email: userMail }, {
            username, password,email:userMail
        }, { new: true })
        res.status(200).json(updateProfile)
       
    } catch (error) {
        res.status(500).json(error)
    }

}