const mysql = require('mysql2'); // mysql2 c'est un module 

const pool = mysql.createPool({ //Au lieu d'une seule connexion, on crée un pool — c'est un groupe de connexions réutilisables. 
  host     : process.env.MYSQL_HOST,
  user     : process.env.MYSQL_USER,
  password : process.env.MYSQL_PASSWORD,
  database : process.env.MYSQL_DATABASE,
  waitForConnections : true,
  connectionLimit    : 10, //Maximum 10 connexions simultanées — si 11 requêtes arrivent en même temps, la 11ème attend qu'une place se libère.
  queueLimit         : 0
});

const promisePool = pool.promise(); // Convertit le pool en version promise pour pouvoir utiliser async/await au lieu des callbacks.

pool.getConnection((err, connection) => { //Teste la connexion au démarrage
  if (err) {
    console.error(' Erreur MySQL :', err.message);
  } else {
    console.log(' MySQL connecté');
    connection.release(); //libère la connexion 
  }
});

module.exports = promisePool; //On exporte le pool — c'est lui qu'on utilise dans les controllers pour faire des requêtes SQL