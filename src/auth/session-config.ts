// session-config.js
import Connect from "connect-pg-simple";
import session from "express-session";
import { PrismaClient } from "@prisma/client";

const ConnectSession = Connect(session);
let sessionStore: any = null;

export const initSessionStore = async () => {
  if (sessionStore) return sessionStore;

  // Optional: Test DB connection first
  const prisma = new PrismaClient();
  try {
    await prisma.$connect();
    console.log("✅ Database connected — initializing session store...");
  } catch (error) {
    console.error("❌ Failed to connect to database:", error);
    throw error;
  } finally {
    await prisma.$disconnect();
  }

  // Now initialize session store
  sessionStore = new ConnectSession({
    conString: process.env.DATABASE_URL,  // ← Critical fix
    tableName: "session",
    createTableIfMissing: true,
  });

  return sessionStore;
};

export { sessionStore }; // remains null until initialized