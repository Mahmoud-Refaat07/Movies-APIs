import { Movie } from "../models/index.js";

export const getMovies = async (req, res) => {
  const movies = await Movie.findAll();
  res.json(movies);
};

export const getMovie = async (req, res) => {
  const movie = await Movie.findByPk(req.params.id);
  res.json(movie);
};

export const createMovie = async (req, res) => {
  const movie = await Movie.create({
    name: req.body.name,
    genre: req.body.genre,
    releaseDate: req.body.releaseDate,
  });

  res.status(201).json(movie);
};

export const updateMovie = async (req, res) => {
  const movie = await Movie.findByPk(req.params.id);

  if (!movie) {
    return res.status(404).json({ message: "Movie Not Found" });
  }

  movie.name = req.body.name;
  movie.genre = req.body.genre;
  movie.releaseDate = req.body.releaseDate;

  await movie.save();

  res.json(movie);
};

export const deleteMovie = async (req, res) => {
  const movie = await Movie.findByPk(req.params.id);

  if (!movie) {
    return res.status(404).json({ message: "Movie Not Found" });
  }

  await movie.destroy();

  res.json({ message: "Movie Deleted" });
};
