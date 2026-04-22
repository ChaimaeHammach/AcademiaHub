const express = require('express');
const router  = express.Router();
const { register, login } = require('../controllers/auth.controller');

// POST /api/auth/register
router.post('/register', register); // Client envoie POST /api/auth/register => register() s'exécute => Crée l'utilisateur dans MongoDB => Retourne le token

// POST /api/auth/login
router.post('/login', login); // Client envoie POST /api/auth/login =>  login() s'exécute =>  Vérifie email + password => Retourne le token

module.exports = router;

// Pourquoi /register et pas /api/auth/register car dans server.js on a déjà défini le préfixe /api/auth : app.use('/api/auth', authRoutes); 
// Pourquoi pas de protect ici ? car ces routes sont publiques n'importe qui peut s'inscrire ou se connecter sans token 