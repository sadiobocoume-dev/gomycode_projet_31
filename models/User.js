const mongoose = require('mongoose')

// Définition du schéma — structure d'un document User dans MongoDB
// Mongoose valide chaque document avant de l'enregistrer
const UserSchema = new mongoose.Schema(
    {
        // required: true — Mongoose rejette tout document sans ce champ
        name: {
            type: String,
            required: true,
            trim: true          // supprime les espaces en début/fin
        },

        // unique: true — deux users ne peuvent pas avoir le même email
        email: {
            type: String,
            required: true,
            unique: true,
            trim: true,
            lowercase: true     // normalise l'email en minuscules
        },

        age: {
            type: Number,
            min: 0              // valeur minimale autorisée
        }
    },
    {
        // timestamps: true — MongoDB ajoute automatiquement
        // createdAt (date de création) et updatedAt (date de modification)
        timestamps: true
    }
)

// mongoose.models.User — évite de recréer le modèle au rechargement
module.exports = mongoose.models.User || mongoose.model('User', UserSchema)
