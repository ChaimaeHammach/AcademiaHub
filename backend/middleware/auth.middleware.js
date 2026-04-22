const jwt = require('jsonwebtoken');

const protect = (req, res, next) => {
  try {
    // Récupérer le token dans le header
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ message: 'Accès refusé — token manquant' });
    }

    //  Extraire le token (enlever "Bearer ")
    const token = authHeader.split(' ')[1]; // decoupe l'authheader, prend le token [1]

    //  Vérifier et décoder le token
    const decoded = jwt.verify(token, process.env.JWT_SECRET); //Vérifie la signature et Vérifie l'expiration (7jrs)

    //  Ajouter les infos de l'utilisateur dans req
    req.user = decoded;

    //  Passer à la route suivante
    next();

  } catch (error) {
    res.status(401).json({ message: 'Token invalide ou expiré' });
  }
};

module.exports = { protect };