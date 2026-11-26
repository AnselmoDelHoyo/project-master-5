let router = require('express').Router();
const Movie = require('../models/Movie');

// Creación de endpoint - Movies

router.get('/', async (req, res) => {
    try {
        const movies = await Movie.find();
        return res.status(200).json(movies);
    } catch (err) {
        return res.status(500).json(err);
    }
});

router.get('/id/:id', async (req, res) => {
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

router.get('/title/:title', async (req, res) => {
    const { title } = req.params;

    try {
        const movieByTitle = await Movie.find({ title });
        return res.status(200).json(movieByTitle);
    } catch (err) {
        return res.status(500).json(err);
    }
});

router.get('/genre/:genre', async (req, res) => {
    const { genre } = req.params;

    try {
        const movieByGenre = await Movie.find({ genre });
        return res.status(200).json(movieByGenre);
    } catch (err) {
        return res.status(500).json(err);
    }
});

router.get('/year/:year', async (req, res) => {
    const { year } = req.params;

    try {
        const movieByYear = await Movie.find({ year: { $gt: year } });
        return res.status(200).json(movieByYear);
    } catch (err) {
        return res.status(500).json(err);
    }
});

router.get('/:movie', (req, res) => {
    const nameMovie = req.params.movie //Guardo en una variable el valor introducido en la url
    const movies = ['Harry Potter', 'Titanic', 'Back to the Future'];
    //Busco el indice donde se encuentra la coincidencia    
    const findMovieIndex = movies.indexOf(nameMovie);
    //Si no hay coincidencia devuelvo mensaje de que no coincide
    if (findMovieIndex === -1) {
        res.send('No se ha encontrado la película');
    }
    res.send(movies[findMovieIndex]);//Envío la respuesta encontrada.
})

// http://localhost:3000/query/?nombre=paco&apellido=pepe

router.get('/query', (req, res) => {
    const nombre = req.query.nombre
    const apellido = req.query.apellido
    // const {nombre,apellido} = req.query
    res.send("¡Hola Mundo! os saluda => " + nombre + " " + apellido +
        " desde GET 2, con Query params")
})

// POST /api/movies
router.post('/', async (req, res, next) => {
    try {
        const { title, director, year, genre, duration } = req.body;

        if (!title || !director || !year || !genre || !duration) {
            return res.status(400).json({
                error: 'Faltan campos obligatorios: title, director, year, genre y duration'
            });
        }

        const newMovie = await Movie.create(req.body);

        res.status(201).json({
            message: 'Película creada correctamente',
            movie: newMovie
        });
    } catch (error) {
        next(error);
    }
});

// PUT /api/movies/:id
router.put('/:id', async (req, res, next) => {
    try {
        const updatedMovie = await Movie.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedMovie) {
            return res.status(404).json({
                error: 'Película no encontrada'
            });
        }

        res.status(200).json({
            message: 'Película actualizada correctamente',
            movie: updatedMovie
        });
    } catch (error) {
        next(error);
    }
});

// DELETE /api/movies/:id
router.delete('/:id', async (req, res, next) => {
    try {
        const deletedMovie = await Movie.findByIdAndDelete(req.params.id);

        if (!deletedMovie) {
            return res.status(404).json({
                error: 'Película no encontrada'
            });
        }

        res.status(200).json({
            message: 'Película eliminada correctamente',
            movie: deletedMovie
        });
    } catch (error) {
        next(error);
    }
});

module.exports = router;