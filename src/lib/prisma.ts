import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

function makeClient() {
  return new PrismaClient({
    log: process.env.NODE_ENV === "development" ? ["error", "warn"] : ["error"],
  });
}

const cached = globalForPrisma.prisma;
export const prisma =
  cached && "communityPost" in cached && "communityLike" in cached ? cached : makeClient();

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;
