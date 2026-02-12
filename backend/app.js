const express = require('express')
const path = require('path')
const cookieParser = require('cookie-parser')
const cors = require('cors')
const adminRoutes = require('./routes/adminRoutes')
const studentRoutes = require('./routes/studentRoutes')
require('dotenv').config()

const app = express()
const PORT = process.env.PORT || 3000

app.use(
  cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:3000',
    credentials: true,
  })
)

app.use(express.json())

app.use(express.urlencoded({ extended: true }))

app.use(cookieParser())

app.use(express.static(path.join(__dirname, 'public')))

app.get('/', (req, res) => {
  res.status(200).json({ message: "Bienvenue sur l'API de gestion des admins et étudiants!" })
})

app.use('/api/admins', adminRoutes)

app.use('/api/students', studentRoutes)

app.use((err, req, res, next) => {
  console.error(err.stack)
  res.status(500).json({ message: "Quelque chose s'est mal passé !", error: err.message })
})

app.listen(PORT, () => {
  console.log(`Serveur API démarré sur le port http://localhost:${PORT}`)
})
