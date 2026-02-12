const db = require('../config/db')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
require('dotenv').config()

const admin = {
  signinadmin: async (email, password) => {
    const [rows] = await db.query('SELECT * FROM admins WHERE email = ?', [email])

    if (rows.length === 0) {
      throw new Error('Admin non trouvé')
    }

    const admin = rows[0]

    const isPasswordValid = await bcrypt.compare(password, admin.pass)

    if (!isPasswordValid) {
      throw new Error('Mot de passe invalide')
    }

    const token = jwt.sign({ id: admin.id, role: admin.role }, process.env.JWT_SECRET_KEY, { expiresIn: '1h' })

    return token
  },

  authentification: (req, res, next) => {
    const token = req.cookies.jwt_token

    if (!token) {
      return res.status(401).json({ message: 'Non autorisé : Token non fourni' })
    }

    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY)

      if (!decoded || decoded.role !== 'admin') {
        return res.status(403).json({ message: 'Accès interdit : rôle non autorisé' })
      }

      req.admin = decoded
      next()
    } catch (error) {
      console.error('Erreur de vérification du JWT :', error.message)
      return res.status(403).json({ message: 'Accès interdit : Token invalide ou expiré' })
    }
  },

  protectadminsignup: async (req, res, next) => {
    try {
      const [rows] = await db.query('SELECT COUNT(*) AS count FROM admins')

      if (rows[0].count === 0) {
        return next()
      }

      admin.authentification(req, res, next)
    } catch (error) {
      console.error('Erreur dans protectadminsignup:', error)
      res.status(500).json({ message: 'Erreur serveur' })
    }
  },

  createadmin: async (adminData) => {
    if (!adminData.pass) {
      throw new Error('Le mot de passe est requis pour créer un admin')
    }

    const hashedPassword = await bcrypt.hash(adminData.pass, 10)

    const newAdmin = {
      nom: adminData.nom,
      email: adminData.email,
      pass: hashedPassword,
      role: 'admin',
    }

    delete newAdmin.id

    const [result] = await db.query('INSERT INTO admins SET ?', [newAdmin])

    return result.insertId
  },

  getalladmins: async () => {
    const [rows] = await db.query('SELECT id, nom, email, role FROM admins')
    return rows
  },

  getadminbyid: async (id) => {
    const [rows] = await db.query('SELECT id, nom, email, role FROM admins WHERE id = ?', [id])
    if (rows.length === 0) {
      throw new Error('Admin non trouvé')
    }
    return rows[0]
  },

  updateadmin: async (id, data) => {
    if (data.pass) {
      data.pass = await bcrypt.hash(data.pass, 10)
    }
    const [result] = await db.query('UPDATE admins SET ? WHERE id = ?', [data, id])
    if (result.affectedRows === 0) {
      throw new Error('Admin non trouvé ou aucune mise à jour effectuée.')
    }
    return result
  },

  deleteadmin: async (id) => {
    const [rows] = await db.query('SELECT id FROM admins WHERE id = ?', [id])
    if (rows.length === 0) {
      throw new Error('Admin non trouvé')
    }
    const [result] = await db.query('DELETE FROM admins WHERE id = ?', [id])
    return result.affectedRows > 0
  },
}

module.exports = admin
