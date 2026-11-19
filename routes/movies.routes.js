let router = require('express').Router();
const Movie = require('../models/Movie');

router.get('/movies/:movie', (req, res) => {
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