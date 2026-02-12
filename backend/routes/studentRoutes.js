const express = require('express')
const router = express.Router()
const studentController = require('../controllers/studentController')
const adminModel = require('../models/adminModel')

router.use(adminModel.authentification)

router.get('/', studentController.getallstudents)

router.post('/', studentController.addstudent)

router.get('/:id', studentController.getstudentbyid)

router.put('/:id', studentController.updatestudent)

router.delete('/:id', studentController.deletestudent)

module.exports = router
