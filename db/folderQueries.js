import { prisma } from "../lib/prisma/prisma.js";

async function getRootFolders(user) {
  return await prisma.folder.findMany({
    orderBy: [{ createdAt: "desc" }, { id: "desc" }],
    where: {
      parentId: null,
      userId: user,
    },
  });
}

async function getRootfiles(user) {
  return await prisma.file.findMany({
    orderBy: [{ uploadedAt: "desc" }, { id: "desc" }],
    where: {
      folderId: null,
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
    include: {
      children: true,
      files: true,
      parentFolder: { select: { dest: true } },
    },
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

async function updateFolderName(name, user, destination) {
  return await prisma.folder.update({
    where: { dest: destination, userId: user },
    data: {
      name: name,
    },
  });
}

async function deleteFolder(user, destination) {
  return await prisma.folder.delete({
    where: { dest: destination, userId: user },
  });
}

async function uploadFile(info, user, destination) {
  return await prisma.file.create({
    data: {
      name: info.name,
      mime: info.mime,
      size: info.size,
      url: info.url,
      user: { connect: { id: user } },
      folder: destination ? { connect: { dest: destination } } : undefined,
    },
  });
}

async function lookupFile(url, user) {
  return await prisma.file.findUnique({
    where: { url: url, userId: user },
  });
}

async function deleteFile(url, user) {
  return await prisma.file.delete({
    where: { url: url, userId: user },
  });
}
export {
  getRootFolders,
  getRootfiles,
  getFolder,
  createFolder,
  updateFolderName,
  deleteFolder,
  uploadFile,
  lookupFile,
  deleteFile,
};
