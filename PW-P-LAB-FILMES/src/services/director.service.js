const prisma = require("../prisma/prismaClient");

const getAllDirectors = async () => {
  return prisma.director.findMany({
    orderBy: { name: "asc" },
  });
};

const getDirectorById = async (id) => {
  const director = await prisma.director.findUnique({
    where: { id },
    include: { movies: true },
  });
  if (!director) {
    const error = new Error("Director não encontrado");
    error.statusCode = 404;
    throw error;
  }
  return director;
};

const createDirector = async (data) => {
  const { name, birthYear } = data;
  if (!name || !birthYear) {
    const error = new Error("Os campos 'name' e 'birthYear' são obrigatórios");
    error.statusCode = 400;
    throw error;
  }
  return prisma.director.create({
    data: { name, birthYear: Number(birthYear) },
  });
};

const updateDirector = async (id, data) => {
  const { name, birthYear } = data;
  const existing = await prisma.director.findUnique({ where: { id } });
  if (!existing) {
    const error = new Error("Director não encontrado");
    error.statusCode = 404;
    throw error;
  }
  if (!name || !birthYear) {
    const error = new Error("Os campos 'name' e 'birthYear' são obrigatórios");
    error.statusCode = 400;
    throw error;
  }
  return prisma.director.update({
    where: { id },
    data: { name, birthYear: Number(birthYear) },
  });
};

const deleteDirector = async (id) => {
  const existing = await prisma.director.findUnique({
    where: { id },
    include: { movies: true },
  });
  if (!existing) {
    const error = new Error("Director não encontrado");
    error.statusCode = 404;
    throw error;
  }
  if (existing.movies.length > 0) {
    const error = new Error("Não é possível apagar um director com filmes associados");
    error.statusCode = 409;
    throw error;
  }
  await prisma.director.delete({ where: { id } });
};

const getMoviesByDirectorId = async (id) => {
  const director = await prisma.director.findUnique({ where: { id } });
  if (!director) {
    const error = new Error("Director não encontrado");
    error.statusCode = 404;
    throw error;
  }
  return prisma.movie.findMany({
    where: { directorId: id },
    orderBy: { title: "asc" },
  });
};

module.exports = {
  getAllDirectors,
  getDirectorById,
  createDirector,
  updateDirector,
  deleteDirector,
  getMoviesByDirectorId,
};