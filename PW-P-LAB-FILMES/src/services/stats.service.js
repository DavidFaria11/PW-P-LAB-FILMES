const prisma = require("../prisma/prismaClient");

const getStats = async () => {
  const totalMovies = await prisma.movie.count();
  const totalDirectors = await prisma.director.count();
  const avgMoviesPerDirector = totalDirectors > 0
    ? (totalMovies / totalDirectors).toFixed(2)
    : 0;

  return {
    totalMovies,
    totalDirectors,
    avgMoviesPerDirector: Number(avgMoviesPerDirector),
  };
};

module.exports = { getStats };