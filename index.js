require('dotenv').config();

const express = require('express');
const helmet = require('helmet');
const moviesRoutes = require('./routes/movies.routes');
const { connect } = require('./utils/db')

const PORT = 3000;
const server = express();

server.use(express.json());

const Character = require('./models/Character');

const router = express.Router();

// - Connection to server
router.get('/', (req, res) => {
    res.send('Server is running');
});

// - Creación de endpoint Characters
router.get('/characters', async (req, res) => {
    return await Character.find()
        .then((characters) => {
            console.log(characters);
            return res.status(200).json(characters);
        })
        .catch((err) => {
            return res.status(500).json(err);
        });
});
router.get('/characters/:id', async (req, res) => {
    const { id } = req.params;
    try {
        const character = await Character.findById(id);
        if (character) {
            return res.status(200).json(character);
        } else {
            return res.status(404).json('No character found by this id');
        }
    } catch (err) {
        return res.status(500).json(err);
    }
});
router.get('/characters/alias/:alias', async (req, res) => {
    const { alias } = req.params;
    try {
        const characterByAlias = await Character.find({ alias });
        return res.status(200).json(characterByAlias);
    } catch (err) {
        return res.status(500).json(err);
    }
});
router.get('/characters/age/:age', async (req, res) => {
    const { age } = req.params;
    try {
        const characterByAge = await Character.find({ age: { $gt: age } });
        return res.status(200).json(characterByAge);
    } catch (err) {
        return res.status(500).json(err);
    }
});
router.post('/characters/create', async (req, res, next) => {
    try {
        const { name, age, alias } = req.body;
        const newCharacter = new Character({ name, age, alias });
        await newCharacter.save();
        return res.status(201).json(newCharacter);
    } catch (err) {
        return res.status(500).json(err);
    }
});
router.delete('/characters/:id', async (req, res, next) => {
    try {
        const { id } = req.params;
        // No será necesaria asignar el resultado a una variable ya que vamos a eliminarlo
        await Character.findByIdAndDelete(id);
        return res.status(200).json('Character deleted!');
    } catch (error) {
        return next(error);
    }
});
router.put('/characters/edit/:id', async (req, res, next) => {
    try {
        const { id } = req.params //Recuperamos el id de la url
        const characterModify = new Character(req.body) //instanciamos un nuevo Character con la información del body
        characterModify._id = id //añadimos la propiedad _id al personaje creado
        const characterUpdated = await Character.findByIdAndUpdate(id, characterModify)
        return res.status(200).json(characterUpdated)//Este personaje que devolvemos es el anterior a su modificación
    } catch (error) {
        return next(error)
    }
});

server.use(
    helmet({
        contentSecurityPolicy: {
            useDefaults: false,
            directives: {
                defaultSrc: ["'none'"],
                connectSrc: ["'self'", "http://localhost:3000"],
                scriptSrc: ["'self'"],
                styleSrc: ["'self'"],
                imgSrc: ["'self'", "data:"],
                fontSrc: ["'self'"],
                baseUri: ["'self'"],
                formAction: ["'self'"],
                frameAncestors: ["'none'"],
            },
        },
    })
);

server.use('/api/movies', moviesRoutes);
server.use('/', router);

async function startServer() {
    try {
        await connect(process.env.DB_URL);

        server.listen(PORT, () => {
            console.log(`Servidor running in http://localhost:${PORT}`);
        });
    } catch (error) {
        console.error("No se pudo iniciar el servidor:", error);
        process.exit(1);
    }
}

startServer();



