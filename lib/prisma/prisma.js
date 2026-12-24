import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../../generated/prisma/client.js";
import formatDate from "../../utils/date-fns.js";

const connectionString = `${process.env.DATABASE_URL}`;

const adapter = new PrismaPg({ connectionString });
const prisma = new PrismaClient({ adapter }).$extends({
  result: {
    folder: {
      createdAtFormatted: {
        needs: { createdAt: true },
        compute: (folder) => formatDate(folder.createdAt),
      },
    },
    file: {
      uploadedAtFormatted: {
        needs: { uploadedAt: true },
        compute: (file) => formatDate(file.uploadedAt),
      },
    },
  },
});

export { prisma };
