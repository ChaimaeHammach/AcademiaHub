const express = require('express');
const cors    = require('cors'); //Autorise React (port 3000) à parler à Express (port 8000)
require('dotenv').config(); //Charge les variables du fichier .env

// Import des connexions aux bases de données
const connectMongo = require('./config/db.mongo');
const db           = require('./config/db.mysql'); // connexion auto au MySQL

// Import des routes
const authRoutes     = require('./routes/auth.routes');
const studentRoutes  = require('./routes/students.routes');
const courseRoutes   = require('./routes/courses.routes');
const gradeRoutes    = require('./routes/grades.routes');

// Initialisation de l'app Express 
const app  = express();
const PORT = process.env.PORT || 8000; //Si PORT est défini dans .env → utilise cette valeur sinon utilise 8000

// Middlewares globaux 
app.use(cors());               // Autorise les requêtes du frontend React
app.use(express.json());       // Permet de lire le JSON dans req.body

//  Connexion aux bases de données 
connectMongo();   // MongoDB Atlas
                  // MySQL se connecte automatiquement au require

// Routes 
app.use('/api/auth',     authRoutes);
app.use('/api/students', studentRoutes);
app.use('/api/courses',  courseRoutes);
app.use('/api/grades',   gradeRoutes);

// Route de test 
app.get('/', (req, res) => {
  res.json({
    message : 'Bienvenue sur AcademiaHub API',
    status  : 'Serveur en ligne',
    port    : PORT
  });
});

//  Gestion des routes inexistantes (404) 
app.use((req, res) => {
  res.status(404).json({ message: 'Route non trouvée' });
});

// Démarrage du serveur
app.listen(PORT, () => {
  console.log(`Serveur démarré sur http://localhost:${PORT}`);
});