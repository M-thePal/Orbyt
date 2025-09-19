// auth/admin-router.js
import AdminJSExpress from "@adminjs/express";
import { admin } from "../adminjs/adminjs.js";
import { authenticate } from "./authentication.js";
import { initSessionStore } from "./session-config.js"; // ← Import init function

let adminRouter: any = null;

export const initAdminRouter = async () => {
  if (adminRouter) return adminRouter;

  const sessionStore = await initSessionStore(); // ← Wait for store

  adminRouter = AdminJSExpress.buildAuthenticatedRouter(
    admin,
    {
      authenticate,
      cookieName: "adminjs",
      cookiePassword: "sessionsecret",
    },
    null,
    {
      store: sessionStore, // ← Now properly initialized
      resave: false,
      saveUninitialized: false,
      secret: "sessionsecret",
      cookie: {
        httpOnly: process.env.NODE_ENV === "production",
        secure: process.env.NODE_ENV === "production",
        maxAge: 24 * 60 * 60 * 1000, // 1 day
      },
      name: "adminjs",
    },
  );

  return adminRouter;
};