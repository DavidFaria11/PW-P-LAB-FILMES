require("dotenv").config();
const { PrismaClient } = require("@prisma/client");
const { PrismaPg } = require("@prisma/adapter-pg");
const { Pool } = require("pg");

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
  await prisma.movie.deleteMany();
  await prisma.director.deleteMany();

  const directors = await prisma.director.createManyAndReturn({
    data: [
      { name: "Christopher Nolan", birthYear: 1970 },
      { name: "Steven Spielberg", birthYear: 1946 },
      { name: "Quentin Tarantino", birthYear: 1963 },
      { name: "Martin Scorsese", birthYear: 1942 },
      { name: "Stanley Kubrick", birthYear: 1928 },
    ],
  });

  const nolan = directors.find((d) => d.name === "Christopher Nolan");
  const spielberg = directors.find((d) => d.name === "Steven Spielberg");
  const tarantino = directors.find((d) => d.name === "Quentin Tarantino");
  const scorsese = directors.find((d) => d.name === "Martin Scorsese");
  const kubrick = directors.find((d) => d.name === "Stanley Kubrick");

  await prisma.movie.createMany({
    data: [
      { title: "Inception", releaseYear: 2010, directorId: nolan.id },
      { title: "The Dark Knight", releaseYear: 2008, directorId: nolan.id },
      { title: "Interstellar", releaseYear: 2014, directorId: nolan.id },
      { title: "Schindler's List", releaseYear: 1993, directorId: spielberg.id },
      { title: "Jurassic Park", releaseYear: 1993, directorId: spielberg.id },
      { title: "Pulp Fiction", releaseYear: 1994, directorId: tarantino.id },
      { title: "Kill Bill", releaseYear: 2003, directorId: tarantino.id },
      { title: "Goodfellas", releaseYear: 1990, directorId: scorsese.id },
      { title: "The Wolf of Wall Street", releaseYear: 2013, directorId: scorsese.id },
      { title: "2001: A Space Odyssey", releaseYear: 1968, directorId: kubrick.id },
      { title: "The Shining", releaseYear: 1980, directorId: kubrick.id },
    ],
  });

  console.log("Seed executado com sucesso");
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });