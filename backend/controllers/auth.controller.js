

const bcrypt = require('bcryptjs'); //Hasher les mots de passe
const jwt    = require('jsonwebtoken'); //Créer et vérifier les tokens JWT
const User   = require('../models/user.model'); // Le modèle MongoDB — représente la collection users

// ── REGISTER ─────────────────────────────────
const register = async (req, res) => {
  try {
    const { nom, email, password, role } = req.body;

    // 1. Vérifier que tous les champs sont présents
    if (!nom || !email || !password) {
      return res.status(400).json({ message: 'Tous les champs sont obligatoires' });
    }

    // 2. Vérifier si l'email existe déjà
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'Cet email est déjà utilisé' });
    }

    // 3. Hasher le mot de passe (10 = niveau de sécurité)
    const hashedPassword = await bcrypt.hash(password, 10);

    // 4. Créer l'utilisateur dans MongoDB
    const newUser = await User.create({
      nom,
      email,
      password : hashedPassword,
      role     : role || 'etudiant' //role || 'etudiant' signifie : si role n'est pas fourni → mettre etudiant par défaut.
    });

    // 5. Générer le token JWT //JWT = JSON Web Token
   // C'est une carte d'identité numérique que le serveur donne à l'utilisateur après la connexion.

    const token = jwt.sign( //crée un token avec 3 paramètres :
      { id: newUser._id, role: newUser.role }, //Données stockées dans le token

      process.env.JWT_SECRET,//Clé secrète pour signer

      { expiresIn: process.env.JWT_EXPIRES_IN } //Le token expire après 7 jours
    );

    res.status(201).json({
      message : 'Inscription réussie',
      token,
      user    : { id: newUser._id, nom: newUser.nom, email: newUser.email, role: newUser.role } //On n'envoie jamais le mot de passe dans la réponse
    });

  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur', error: error.message });
  }
};

// ── LOGIN ─────────────────────────────────────
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // 1. Vérifier que les champs sont présents
    if (!email || !password) {
      return res.status(400).json({ message: 'Email et mot de passe requis' });
    }

    // 2. Chercher l'utilisateur par email
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: 'Utilisateur non trouvé' });
    }

    // 3. Comparer le mot de passe avec le hash
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Mot de passe incorrect' });
    }

    // 4. Générer le token JWT
    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN }
    );

    res.status(200).json({
      message : 'Connexion réussie',
      token,
      user    : { id: user._id, nom: user.nom, email: user.email, role: user.role }
    });

  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur', error: error.message });
  }
};

module.exports = { register, login };