const mongoose = require("mongoose");

const Character = require("../models/Character");
const Movie = require("../models/Movie");
const { characterDocuments } = require("../seeds/characters.seeds");
const { movieDocuments } = require("../seeds/movies.seed");

const connect = async (urlDb) => {
    try {
        await mongoose.connect(urlDb);
        console.log("Conectado a MongoDB correctamente");

        await Character.deleteMany({});
        await Movie.deleteMany({});

        await Character.insertMany(characterDocuments);
        await Movie.insertMany(movieDocuments);
    } catch (error) {
        console.error("Error al conectar o sembrar la base de datos:", error);
        throw error;
    }
};

module.exports = { connect };


// const mongoose = require('mongoose');

// const Character = require('../models/Character');
// const Movie = require('../models/Movie');
// const { characterDocuments } = require('../seeds/characters.seeds');
// const { movieDocuments } = require('../seeds/movies.seed');

// const connect = async (urlDb) => {
//     try {
//         await mongoose.connect(urlDb)
//             .then(async () => {
//                 const allCharacters = await Character.find();
//                 if (allCharacters.length) {
//                     await Character.collection.drop();
//                 }
//                 const allMovies = await Movie.find();
//                 if (allMovies.length) {
//                     await Movie.collection.drop();
//                 }
//             })
//             .catch((err) => console.log(`Error deleting data: ${err}`))
//             .then(async () => {
//                 await Character.insertMany(characterDocuments);
//                 await Movie.insertMany(movieDocuments);
//                 console.log('Database Created')
//             })
//             .catch((err) => console.log(`Error creating data: ${err}`))
//             .finally(() => mongoose.disconnect());
//         console.log(`Conected with db succesfully`);
//     } catch (error) {
//         console.log(error)
//     };
// }

// module.exports = {
//     connect
// };