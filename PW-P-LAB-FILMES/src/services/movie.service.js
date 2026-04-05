const prisma = require("../prisma/prismaClient");

const getAllMovies = async (query) => {
  const page = parseInt(query.page) || 1;
  const limit = parseInt(query.limit) || 10;
  const sort = query.sort;
  const skip = (page - 1) * limit;

  const allowedSortFields = ["title", "releaseYear"];
  let orderBy = { title: "asc" };
  if (sort && allowedSortFields.includes(sort)) {
    orderBy = { [sort]: "asc" };
  }

  const movies = await prisma.movie.findMany({
    skip,
    take: limit,
    orderBy,
    include: { director: true },
  });

  const total = await prisma.movie.count();

  return {
    page,
    limit,
    total,
    totalPages: Math.ceil(total / limit),
    data: movies,
  };
};

const getMovieById = async (id) => {
  const movie = await prisma.movie.findUnique({
    where: { id },
    include: { director: true },
  });
  if (!movie) {
    const error = new Error("Filme não encontrado");
    error.statusCode = 404;
    throw error;
  }
  return movie;
};

const createMovie = async (data) => {
  const { title, releaseYear, directorId } = data;
  if (!title || !releaseYear || !directorId) {
    const error = new Error("Campos obrigatórios em falta");
    error.statusCode = 400;
    throw error;
  }
  const director = await prisma.director.findUnique({
    where: { id: Number(directorId) },
  });
  if (!director) {
    const error = new Error("O director indicado não existe");
    error.statusCode = 400;
    throw error;
  }
  return prisma.movie.create({
    data: {
      title,
      releaseYear: Number(releaseYear),
      directorId: Number(directorId),
    },
    include: { director: true },
  });
};

const updateMovie = async (id, data) => {
  const { title, releaseYear, directorId } = data;
  const existing = await prisma.movie.findUnique({ where: { id } });
  if (!existing) {
    const error = new Error("Filme não encontrado");
    error.statusCode = 404;
    throw error;
  }
  if (!title || !releaseYear || !directorId) {
    const error = new Error("Campos obrigatórios em falta");
    error.statusCode = 400;
    throw error;
  }
  const director = await prisma.director.findUnique({
    where: { id: Number(directorId) },
  });
  if (!director) {
    const error = new Error("O director indicado não existe");
    error.statusCode = 400;
    throw error;
  }
  return prisma.movie.update({
    where: { id },
    data: {
      title,
      releaseYear: Number(releaseYear),
      directorId: Number(directorId),
    },
    include: { director: true },
  });
};

const deleteMovie = async (id) => {
  const existing = await prisma.movie.findUnique({ where: { id } });
  if (!existing) {
    const error = new Error("Filme não encontrado");
    error.statusCode = 404;
    throw error;
  }
  await prisma.movie.delete({ where: { id } });
};

const searchMoviesByTitle = async (title) => {
  return prisma.movie.findMany({
    where: {
      title: {
        contains: title,
        mode: "insensitive",
      },
    },
    include: { director: true },
    orderBy: { title: "asc" },
  });
};

module.exports = {
  getAllMovies,
  getMovieById,
  createMovie,
  updateMovie,
  deleteMovie,
  searchMoviesByTitle,
};