const admin = require('../models/adminModel')

const signup = async (req, res) => {
  try {
    const adminId = await admin.createadmin(req.body)
    res.status(201).json({ message: 'Admin créé avec succès', adminId })
  } catch (error) {
    res.status(400).json({ error: error.message })
  }
}

const signin = async (req, res) => {
  try {
    const { email, pass } = req.body
    const token = await admin.signinadmin(email, pass)

    res.cookie('jwt_token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 3600000,
      sameSite: 'Lax',
    })

    res.status(200).json({ message: 'Connexion réussie !' })
  } catch (error) {
    res.status(401).json({ error: error.message })
  }
}

const getadmins = async (req, res) => {
  try {
    const admins = await admin.getalladmins()
    res.status(200).json(admins)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

const getadminbyid = async (req, res) => {
  try {
    const adminData = await admin.getadminbyid(req.params.id)
    res.status(200).json(adminData)
  } catch (error) {
    res.status(404).json({ error: error.message })
  }
}

const updateadmin = async (req, res) => {
  try {
    await admin.updateadmin(req.params.id, req.body)
    res.status(200).json({ message: 'Admin mis à jour avec succès' })
  } catch (error) {
    res.status(400).json({ error: error.message })
  }
}

const deleteadmin = async (req, res) => {
  try {
    await admin.deleteadmin(req.params.id)
    res.status(200).json({ message: 'Admin supprimé avec succès' })
  } catch (error) {
    res.status(404).json({ error: error.message })
  }
}

const logout = (req, res) => {
  res.clearCookie('jwt_token', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'Lax',
  })
  res.status(200).json({ message: 'Déconnexion réussie' })
}

module.exports = {
  signup,
  signin,
  getadmins,
  getadminbyid,
  updateadmin,
  deleteadmin,
  logout,
}
