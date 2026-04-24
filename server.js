// dotenv doit etre charge en premier
// pourque process.env soit disponible ds ts les autres fichiers
require('dotenv').config()

const express = require('express')
const connectDB = require('./config/db')
const User = require('./models/User')



const app = express()
const PORT = process.env.PORT || 3000

// middleswares glbaux

// express.json(). - permet a express de lire le corps JSON des requetes
//sans ca ,req.body. serait undefined dans les routes POST et PUT
app.use(express.json())

// connexion a MONGODB
// on connecte la base avant de demarer le serveur
connectDB()

// Route get- Retourner tous les utilsateurs
//METHODE : GET
//URL  : http://localhost:3000/users
// REponse, un tableau json de ts les users

app.get('/users', async (req, res) => {
    try {
        // User.find() recupere ts les docs de la collection users
        //sans filtre, retourne tout
        const users = await User.find()
        res.status(200).json(users)
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
})

// Route POST - ajouter un nouvel  utilisateur
//Methode : POST
//URL : http://localhost:3000/users
//Body : {"name":"Sadio", "email": "sadio@gmail.com", "age": 25 }

app.post('/users', async (req, res) => {
    try {
        //req.body contient les donnes envoyes par le client
        const { name, email, age } = req.body

        // validation manuelle - on verifie les champs obligatoires
        //Mongoose valide aussi, mais on renvoie un message clair au client
        if (!name || !email) {
            return res.status(400).json({ error: 'name et email st obligatoires' })
        }
        //User.create() - cree. et sauvegare le document en une seulr operation
        const user = await User.create({ name, email, age })
        // 201 created - code HTTP standard pour une ressource creee
        res.status(201).json(user)
    } catch (error) {
        // code 11000 - erreur MDB pour un email existant (unique:true)
        if (error.code === 11000) {
            return res.status(400).json({ error: 'Cet email existe deja' })
        }
        res.status(500).json({ error: error.message })
    }
})

// Route PUT - editer un utilisateur par ID
//METHODe : PUT
//URL.  :  http://localhost:3000/users/:id
//params. : :id = l'_id MDB du user a modifier
//Body.  :{"name": "Nouveau nom", "age:30"}
//Reponse : Le document  mis a jour
app.put('/users/:id', async (req, res) => {
    try {
        // req.params.id -  recupere le parametre depuis l'url 
        const user = await User.findByIdAndUpdate(
            req.params.id, // le document a modifier
            req.body, // nouvelles valeurs
            {
                new: true,
                runValidators: true     // applique les validations du schema sur la mise ajour
            }
        )
        // si l'id n'existe las dans la base de donnees, findByAndUpdate return null
        if (!user) {
            return res.status(404).json({ error: 'Utilisateur introuvable' })
        }
        res.status(200).json(user)
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
})

// route delete - supprimer un utilisateur par id
//Methode : DELETE
//URL.    : http://localhost:3000/users/:id
//params : :id = l'_id MDB a supprimer
//REPONSE : message de confirmation

app.delete('/users/:id', async (req, res) => {
    try {
        // findByAndDelete() - trouve par_id et supprime en une seule operation
        // retourne le document supprime ou null si non trouve
        const user = await User.findByIdAndDelete(req.params.id)

        if (!user) {
            return res.status(404).json({ error: 'Utilisateur introuvable' })
        }
        res.status(200).json({ message: `${user.name} supprime avec succes` })
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
})

// Middleware 404
// capture ttes les routes non defonies ci-dessus
//doit tjrs etre place en Dernier
app.use((req, res) => {
    res.status(404).json({ error: `Route ${req.url} introuvable` })
})

// DEMARAGE du serveur
app.listen(PORT, () => {
    console.log(`serveur demarre sur http://localhost:${PORT}`)
})