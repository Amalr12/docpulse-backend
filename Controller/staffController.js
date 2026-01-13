const staffs = require("../model/staffModel");

exports.addStaffController=async(req,res)=>{
    console.log(`inside staff controller`);
     const {name,age,blood,department,phone,designation}=req.body
        console.log(name,age,blood,department,phone,designation);
        //   console.log(req.files);

        try {
            const allStaffs=await staffs({
                name,age,blood,department,phone,designation
            })
            await allStaffs.save()
            res.status(200).json(allStaffs)
        } catch (error) {
            res.status(500).json(error)
        }
    
}

exports.getStaffController=async(req,res)=>{
    try {
        const getStaffs=await staffs.find().sort({_id:-1})
        res.status(200).json(getStaffs)
    } catch (error) {
        res.status(500).json(error)
    }
}

exports.deleteStaffController=async(req,res)=>{
    const {id}=req.params
    try {
          await staffs.findByIdAndDelete({ _id:id })
           res.status(200).json(`Staff Deleted`)
    } catch (error) {
        res.status(500).json(error)
    }

}