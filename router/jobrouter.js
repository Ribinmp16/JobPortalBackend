const express = require('express')
const controller = require('../controller/jobcontroller')

const router=express.Router()
router.get("/api/job",controller.getalljobs)
router.post("/api/job",controller.addjobs)
router.get("/api/job/:id",controller.getajob)
router.put("/api/job/:id",controller.updateajob)
router.delete("/api/job/:id",controller.deleteajob)

module.exports = router