import { prisma } from "../lib/prisma/prisma";

async function main() {
  // seeding logic goes here
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
