const db = require('../config/db.mysql');

// GET tous les cours 
const getAllCourses = async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM cours'); //db.query('SELECT * FROM cours') — exécute la requête SQL et retourne un tableau de résultats. 
    //const [rows] — on déstructure le résultat. MySQL retourne [rows, fields] — on prend juste rows (les données).
    res.status(200).json(rows);
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur', error: error.message });
  }
};

//  GET un cours par ID 
const getCourseById = async (req, res) => {
  try {
    const { id } = req.params;
    const [rows] = await db.query('SELECT * FROM cours WHERE id = ?', [id]); //le ? est un paramètre préparé

    if (rows.length === 0) {
      return res.status(404).json({ message: 'Cours non trouvé' });
    }
    res.status(200).json(rows[0]);
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur', error: error.message });
  }
};

// POST créer un cours 
const createCourse = async (req, res) => {
  try {
    const { titre, description, professeur } = req.body;

    if (!titre) {
      return res.status(400).json({ message: 'Le titre est obligatoire' });
    }

    const [result] = await db.query(
      'INSERT INTO cours (titre, description, professeur) VALUES (?, ?, ?)',
      [titre, description, professeur]
    );

    res.status(201).json({ message: 'Cours créé', id: result.insertId });
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur', error: error.message });
  }
};

//  PUT modifier un cours 
const updateCourse = async (req, res) => {
  try {
    const { id } = req.params;
    const { titre, description, professeur } = req.body;

    const [result] = await db.query(
      'UPDATE cours SET titre = ?, description = ?, professeur = ? WHERE id = ?',
      [titre, description, professeur, id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Cours non trouvé' });
    }
    res.status(200).json({ message: 'Cours mis à jour' });
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur', error: error.message });
  }
};

// DELETE supprimer un cours 
const deleteCourse = async (req, res) => {
  try {
    const { id } = req.params;
    const [result] = await db.query('DELETE FROM cours WHERE id = ?', [id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Cours non trouvé' });
    }
    res.status(200).json({ message: 'Cours supprimé' });
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur', error: error.message });
  }
};

module.exports = { getAllCourses, getCourseById, createCourse, updateCourse, deleteCourse }; //On exporte toutes les fonctions pour les utiliser dans courses.routes.js