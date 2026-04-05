const movieService = require("../services/movie.service");

const getAllMovies = async (req, res, next) => {
  try {
    const movies = await movieService.getAllMovies(req.query);
    res.status(200).json(movies);
  } catch (error) {
    next(error);
  }
};

const getMovieById = async (req, res, next) => {
  try {
    const movie = await movieService.getMovieById(Number(req.params.id));
    res.status(200).json(movie);
  } catch (error) {
    next(error);
  }
};

const createMovie = async (req, res, next) => {
  try {
    const movie = await movieService.createMovie(req.body);
    res.status(201).json(movie);
  } catch (error) {
    next(error);
  }
};

const updateMovie = async (req, res, next) => {
  try {
    const movie = await movieService.updateMovie(Number(req.params.id), req.body);
    res.status(200).json(movie);
  } catch (error) {
    next(error);
  }
};

const deleteMovie = async (req, res, next) => {
  try {
    await movieService.deleteMovie(Number(req.params.id));
    res.status(204).send();
  } catch (error) {
    next(error);
  }
};

const searchMoviesByTitle = async (req, res, next) => {
  try {
    const { title } = req.query;
    if (!title) {
      return res.status(400).json({
        message: "O parâmetro 'title' é obrigatório",
      });
    }
    const movies = await movieService.searchMoviesByTitle(title);
    res.status(200).json(movies);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllMovies,
  getMovieById,
  createMovie,
  updateMovie,
  deleteMovie,
  searchMoviesByTitle,
};