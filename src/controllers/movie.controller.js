const catchError = require('../utils/catchError');
const Movie = require('../models/Movie');
const Genre = require('../models/Genre');
const Actor = require('../models/Actor');
const Director = require('../models/Director');

const getAll = catchError(async(req, res) => {
    const movie = await Movie.findAll({include: [Genre,Actor,Director]});
    return res.json(movie);
});

const create = catchError(async(req, res) => {
    const {name,image,synopsis,releaseYear, actorId, directorId, genreId} = req.body
    const movie = await Movie.create({
        name,image,synopsis,releaseYear,actorId, directorId, genreId
    });

    return res.status(201).json(movie);
});

const getOne = catchError(async(req, res) => {
    const { id } = req.params;
    const movie = await Movie.findByPk(id);
    if(!movie) return res.sendStatus(404);
    return res.json(movie);
});

const remove = catchError(async(req, res) => {
    const { id } = req.params;
    await Movie.destroy({ where: {id} });
    return res.sendStatus(204);
});

const update = catchError(async(req, res) => {
    const { id } = req.params;
     const {name,image,synopsis,releaseYear, actorId, directorId, genreId} = req.body
    const movie = await Movie.update({
        name,image,synopsis,releaseYear, actorId, directorId, genreId
    },
        { where: {id}, returning: true }
    );
    if(movie[0] === 0) return res.sendStatus(404);
    return res.json(movie[1][0]);
});

const setMovieGenres = catchError(async (req, res) => {
  const { id } = req.params;
  const movie = await Movie.findByPk(id);
  if (!movie) return res.status(404).json({ message: "Movie not found" });
  await movie.setGenres(req.body);
  const genre = await movie.getGenres();
  return res.json(genre);
});


const setMovieActors = catchError(async (req, res) => {
  const { id } = req.params;
  const movie = await Movie.findByPk(id);
  if (!movie) return res.status(404).json({ message: "Movie not found" });
  await movie.setActors(req.body);
  const actor = await movie.getActors();
  return res.json(actor);
});


const setMovieDirectors = catchError(async (req, res) => {
  const { id } = req.params;
  const movie = await Movie.findByPk(id);
  if (!movie) return res.status(404).json({ message: "Movie not found" });
  await movie.setDirectors(req.body);
  const director = await movie.getDirectors();
  return res.json(director);
});




module.exports = {
    getAll,
    create,
    getOne,
    remove,
    update,
    setMovieGenres,
    setMovieActors,
    setMovieDirectors
}