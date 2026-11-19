const express = require('express');
const { connect } = require('./utils/db')
require('dotenv').config();

const Movie = require('./models/Movie');
const Character = require('./models/Character');

const urlDb = process.env.DB_URL;

connect(urlDb);

const PORT = 3000;
const server = express();

const router = express.Router();

// Creación de endpoint - Movies

router.get('/movies', async (req, res) => {
    try {
        const movies = await Movie.find();
        return res.status(200).json(movies)
    } catch (err) {
        return res.status(500).json(err);
    }
});

router.get('/movies/id/:id', async (req, res) => {
    const id = req.params.id;
    try {
        const movie = await Movie.findById(id);
        if (movie) {
            return res.status(200).json(movie);
        } else {
            return res.status(404).json('No movie found by this id');
        }
    } catch (err) {
        return res.status(500).json(err);
    }
});

router.get('/movies/title/:title', async (req, res) => {
    const { title } = req.params;

    try {
        const movieByTitle = await Movie.find({ title });
        return res.status(200).json(movieByTitle);
    } catch (err) {
        return res.status(500).json(err);
    }
});

router.get('/movies/genre/:genre', async (req, res) => {
    const { genre } = req.params;

    try {
        const movieByGenre = await Movie.find({ genre });
        return res.status(200).json(movieByGenre);
    } catch (err) {
        return res.status(500).json(err);
    }
});

router.get('/movies/year/:year', async (req, res) => {
    const { year } = req.params;

    try {
        const movieByYear = await Movie.find({ year: { $gt: year } });
        return res.status(200).json(movieByYear);
    } catch (err) {
        return res.status(500).json(err);
    }
});

// - Creación de endpoint Characters

router.get('/characters', async (req, res) => {
    return Character.find()
        .then((characters) => {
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

router.post("/characters/create", async (req, res, next) => {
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
        const {id} = req.params;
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
        const characterUpdated = await Character.findByIdAndUpdate(id , characterModify)
        return res.status(200).json(characterUpdated)//Este personaje que devolvemos es el anterior a su modificación
    } catch (error) {
        return next(error)
    }
});

server.use('/', router);

server.listen(PORT, () => {
    console.log(`Server running in <http://localhost>:${PORT}`);
});



