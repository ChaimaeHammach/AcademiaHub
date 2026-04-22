
const db = require('../config/db.mysql');

// GET toutes les notes 
const getAllGrades = async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT n.id, u.nom AS etudiant, c.titre AS cours, n.note, n.createdAt
      FROM notes n
      JOIN utilisateurs u ON n.etudiant_id = u.id
      JOIN cours c        ON n.cours_id    = c.id
    `);
    res.status(200).json(rows);
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur', error: error.message });
  }
};

// GET notes d'un étudiant 
const getGradesByStudent = async (req, res) => {
  try {
    const { id } = req.params;
    const [rows] = await db.query(`
      SELECT n.id, c.titre AS cours, n.note, n.createdAt
      FROM notes n
      JOIN cours c ON n.cours_id = c.id
      WHERE n.etudiant_id = ?
    `, [id]);

    res.status(200).json(rows);
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur', error: error.message });
  }
};

//  POST ajouter une note 
const createGrade = async (req, res) => {
  try {
    const { etudiant_id, cours_id, note } = req.body;

    if (!etudiant_id || !cours_id || note === undefined) { //note === undefined — on utilise === undefined au lieu de !note parce que note = 0 est une valeur valide — si on écrivait !note, une note de 0 serait rejetée 
      return res.status(400).json({ message: 'etudiant_id, cours_id et note sont obligatoires' });
    }

    if (note < 0 || note > 20) {
      return res.status(400).json({ message: 'La note doit être entre 0 et 20' });
    }

    const [result] = await db.query(
      'INSERT INTO notes (etudiant_id, cours_id, note) VALUES (?, ?, ?)',
      [etudiant_id, cours_id, note]
    );

    res.status(201).json({ message: 'Note ajoutée', id: result.insertId });
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur', error: error.message });
  }
};

//PUT modifier une note 
const updateGrade = async (req, res) => {
  try {
    const { id } = req.params;
    const { note } = req.body;

    if (note < 0 || note > 20) {
      return res.status(400).json({ message: 'La note doit être entre 0 et 20' });
    }

    const [result] = await db.query(
      'UPDATE notes SET note = ? WHERE id = ?',
      [note, id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Note non trouvée' });
    }
    res.status(200).json({ message: 'Note mise à jour' });
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur', error: error.message });
  }
};

//  DELETE supprimer une note 
const deleteGrade = async (req, res) => {
  try {
    const { id } = req.params;
    const [result] = await db.query('DELETE FROM notes WHERE id = ?', [id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Note non trouvée' });
    }
    res.status(200).json({ message: 'Note supprimée' });
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur', error: error.message });
  }
};

module.exports = { getAllGrades, getGradesByStudent, createGrade, updateGrade, deleteGrade };