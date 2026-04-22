const db = require('../config/db.mysql');

//GET tous les étudiants 
const getAllStudents = async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM utilisateurs WHERE role = "etudiant"');
    res.status(200).json(rows);
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur', error: error.message });
  }
};

//  GET un étudiant par ID 
const getStudentById = async (req, res) => {
  try {
    const { id } = req.params;
    const [rows] = await db.query('SELECT * FROM utilisateurs WHERE id = ?', [id]);

    if (rows.length === 0) {
      return res.status(404).json({ message: 'Étudiant non trouvé' });
    }
    res.status(200).json(rows[0]);
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur', error: error.message });
  }
};

//  POST créer un étudiant 
const createStudent = async (req, res) => {
  try {
    const { nom, email, age, password } = req.body;

    if (!nom || !email || !password) {
      return res.status(400).json({ message: 'nom, email et password sont obligatoires' });
    }

    const bcrypt = require('bcryptjs');
    const hashedPassword = await bcrypt.hash(password, 10);

    const [result] = await db.query(
      'INSERT INTO utilisateurs (nom, email, age, password, role) VALUES (?, ?, ?, ?, "etudiant")',
      [nom, email, age, hashedPassword]
    );

    res.status(201).json({ message: 'Étudiant créé', id: result.insertId });
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur', error: error.message });
  }
};

//  PUT modifier un étudiant 
const updateStudent = async (req, res) => {
  try {
    const { id } = req.params;
    const { nom, email, age } = req.body;

    const [result] = await db.query(
      'UPDATE utilisateurs SET nom = ?, email = ?, age = ? WHERE id = ?',
      [nom, email, age, id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Étudiant non trouvé' });
    }
    res.status(200).json({ message: 'Étudiant mis à jour' });
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur', error: error.message });
  }
};

// DELETE supprimer un étudiant 
const deleteStudent = async (req, res) => {
  try {
    const { id } = req.params;
    const [result] = await db.query('DELETE FROM utilisateurs WHERE id = ?', [id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Étudiant non trouvé' });
    }
    res.status(200).json({ message: 'Étudiant supprimé' });
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur', error: error.message });
  }
};

module.exports = { getAllStudents, getStudentById, createStudent, updateStudent, deleteStudent };