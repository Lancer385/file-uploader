import { prisma } from "../lib/prisma/prisma.js";

async function main() {
  await prisma.folder.create({
    data: {
      name: "aaaa",
      user: { connect: { id: 7 } },
    },
  });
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
