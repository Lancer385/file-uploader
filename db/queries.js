import { prisma } from "../lib/prisma/prisma.js";

async function getUserByID(id) {
  return await prisma.user.findUnique({
    where: { id: id },
  });
}

async function getUserByUsername(username) {
  return await prisma.user.findUnique({
    where: { username: username },
  });
}

async function signupUser(username, password) {
  await prisma.user.create({
    data: {
      username: username,
      password: password,
    },
  });
}

export { getUserByID, getUserByUsername, signupUser };
