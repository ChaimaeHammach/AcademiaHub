const mongoose = require('mongoose');

const connectMongo = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI); //On se connecte à MongoDB Atlas avec l'URL stockée dans le fichier .env
    console.log(' MongoDB Atlas connecté');
  } catch (error) {
    console.error(' Erreur MongoDB :', error.message);
    process.exit(1); // arret avec erreur, exit(0) arret normal 
  }
};

module.exports = connectMongo;