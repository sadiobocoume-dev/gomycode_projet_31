const mongoose = require('mongoose')

// Fonction de connexion a MongoDB atlas
// on la separe dans un fichier dediee pour garder server.js
async function connectDB() {
    try {
        await mongoose.connect(process.env.MONGO_URI)
        console.log('MongoDB connecte')
    } catch (error) {
        console.error('Erreur de connexion MongoDB :', error.message)
        // inutile de demarrer une API sans base de donnees
        process.exit(1)
    }
}

module.exports = connectDB