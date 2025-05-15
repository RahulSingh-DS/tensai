import { PrismaClient } from "@prisma/client"; // ✅ correct import

const globalForPrisma = globalThis; // simple

export const db = globalForPrisma.prisma || new PrismaClient(); // safe

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = db;
}
