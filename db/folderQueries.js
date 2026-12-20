import { prisma } from "../lib/prisma/prisma.js";

async function getRootFolders(user) {
  return await prisma.folder.findMany({
    where: {
      parentId: null,
      userId: user,
    },
  });
}

async function getFolder(user, destnation) {
  return await prisma.folder.findUnique({
    where: {
      dest: destnation,
      userId: user,
    },
    include: { children: true },
  });
}
async function createFolder(name, user, destination) {
  return await prisma.folder.create({
    data: {
      name: name,
      user: { connect: { id: user } },
      /* for self one-to-many create, if the destination of the parent folder
         provided, link it to said parent. Otherwise, create it at root level.
      */
      parentFolder: destination
        ? { connect: { dest: destination } }
        : undefined,
    },
  });
}

export { getRootFolders, getFolder, createFolder };
