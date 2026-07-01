const { Color } = require("../../modal/colorModal")

const addColor = async (req, res) => {

    try {
        // console.log(req.body)
        let data = await Color(req.body)
        await data.save()
        res.status(200).json({ message: "color added successfully ....", data })
    }
    catch (error) {
        console.error(error)
        res.status(500).json({ message: "internal server error " })
    }

}

const viewColor = async (req, res) => {


    try {

        let searchValue = req.query.search


        console.log(searchValue)
        console.log(typeof (searchValue))


        let filterObj = {}


        if (searchValue) {
            if (isNaN(searchValue)) {
                filterObj.Color = { $regex: searchValue, $options: "i" }
            }
        }


        let data = await Color.find(filterObj)
        res.status(200).json({ message: "material view properly ....", data })

    }
    catch (error) {
        console.error(error)
        res.status(500).json({ message: "internal server error " })

    }
}

const updateStatus = async (req, res) => {
    try {

        let currentStatus=await Color.findById(req.params)
        let oldStatus=!(currentStatus.status)
        
        // console.log(oldStatus)
        await Color.findByIdAndUpdate(req.params , {$set:{status:oldStatus}})
        
        res.status(200).json({ message: "color status updated properly ...." } )

    }
    catch (error) {
        console.error(error)
        res.status(500).json({ message: "internal server error " })

    }
}



const singleDelete = async (req, res) => {

    try {

        await Color.findByIdAndDelete(req.params)
        res.status(200).json({ message: "deleted successfully ...." })

    }
    catch (error) {
        console.error(error)
        res.status(500).json({ message: "internal server error " })

    }

}

const multipleDelete = async (req, res) => {

    try {
        console.log(req.body)
        await Color.deleteMany({ _id: req.body })
        res.status(200).json({ message: "deleted successfully ..." })

    }
    catch {

        console.log(error)
        res.status(500).json({ message: "internal server error " })
    }

}

const fetchColorData = async (req, res) => {
    try {

        // console.log(req.params)

        //    let data = await Color.findById(req.params)

        //     res.status(200).json({message: "fetched the original data successfully "} , data)
        
        let data = await Color.findById(req.params)
        res.status(200).json({ message: "Fetch Successfully", data })
    }
    catch {
        console.log(error)
        res.status(500).json({ message: "internal server error " })
    }
}

   const EditColorData = async(req,res)=>{
        try{
            console.log(req.params)
            await Color.findByIdAndUpdate(req.params , {$set:req.body})
            res.status(200).json({message:"edited color Successfully"})
        }
        catch (error) {
        console.error(error)
        res.status(500).json({ message: "internal server error " })
    }
    }
module.exports = {
    addColor,
    viewColor,
    singleDelete,
    multipleDelete,
    fetchColorData,
    EditColorData,
    updateStatus
}