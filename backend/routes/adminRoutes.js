const express = require('express')
const router = express.Router()
const adminController = require('../controllers/adminController')
const adminModel = require('../models/adminModel')

router.post('/signin', adminController.signin)

router.post('/signup', adminModel.protectadminsignup, adminController.signup)

router.post('/logout', adminController.logout)

router.use(adminModel.authentification)

router.get('/', adminController.getadmins)

router.get('/:id', adminController.getadminbyid)

router.put('/:id', adminController.updateadmin)

router.delete('/:id', adminController.deleteadmin)

module.exports = router
