const db = require('../config/db')

const student = {
  getallstudents: async () => {
    const [rows] = await db.query('SELECT * FROM students')
    return rows
  },

  getstudentbyid: async (id) => {
    const [rows] = await db.query('SELECT * FROM students WHERE id = ?', [id])
    return rows[0] || null
  },

  createstudent: async (studentData) => {
    const [result] = await db.query('INSERT INTO students SET ?', [studentData])
    return result.insertId
  },

  updatestudent: async (id, studentData) => {
    const [result] = await db.query('UPDATE students SET ? WHERE id = ?', [studentData, id])
    if (result.affectedRows === 0) {
      throw new Error('Étudiant non trouvé ou aucune mise à jour effectuée.')
    }
    return result
  },

  deletestudent: async (id) => {
    const [rows] = await db.query('SELECT id FROM students WHERE id = ?', [id])
    if (rows.length === 0) {
      throw new Error('Étudiant non trouvé')
    }
    const [result] = await db.query('DELETE FROM students WHERE id = ?', [id])
    return result.affectedRows > 0
  },
}

module.exports = student
