const job = require('../model/jobmodel')


//add a job
exports.addjobs = async (req, res) => {
    try {
        const ajob = await job.create(req.body)
        res.status(200).json({ message: " JOB ADDED", ajob })
    } catch (err) {
        res.status(500).json({ message: "server error" + err })
    }
}

//View all jobs
exports.getalljobs = async (req, res) => {
    try {
        const alljob = await job.find()
        res.status(200).json({ message: "ALL JOBS FETCHED", alljob })
    } catch (err) {
        res.status(500).json({ message: "server error" + err })
    }
}

// VIEW A JOB
exports.getajob = async (req, res) => {
    const { userid } = req.params
    try {
        const ajob = await job.findOne({ userid })
        res.status(200).json({ message: "JOB FETCHED", userid, ajob })
    } catch (err) {
        res.status(500).json({ message: "server error" + err })
    }
}

//update job
exports.updateajob = async (req, res) => {
    const {id,reqbody } = req.params
    try {
        const ujob = await job.findByIdAndUpdate(id, req.body, { new: true })
        res.status(200).json({ message: "JOB UPDATED",id,reqbody, ujob })
    } catch (err) {
        res.status(500).json({ message: "server error" + err })
    }
}

//delete a job
exports.deleteajob = async (req, res) => {
    const {id} = req.params
    try {
        const djob = await job.findByIdAndDelete(id)
        res.status(200).json({ message: "JOB  DELETED",id,djob })
    } catch (err) {
        res.status(500).json({ message: "server error" + err })
    }
}