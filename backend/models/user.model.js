const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  nom: {
    type     : String,
    required : [true, 'Le nom est obligatoire']
  },
  email: {
    type     : String,
    required : [true, 'L\'email est obligatoire'],
    unique   : true,
    lowercase: true
  },
  password: {
    type     : String,
    required : [true, 'Le mot de passe est obligatoire'],
    minlength: 6
  },
  role: {
    type    : String,
    enum    : ['etudiant', 'admin'],
    default : 'etudiant'
  }
}, { timestamps: true }); // Ajoute createdAt et updatedAt automatiquement

module.exports = mongoose.model('User', userSchema);