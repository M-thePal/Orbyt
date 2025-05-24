import AdminJSExpress from "@adminjs/express";
import { admin } from "../adminjs/adminjs.js";
import { sessionStore } from "./session-config.js";
import { authenticate } from "./authentication.js";

const adminRouter = AdminJSExpress.buildAuthenticatedRouter(
  admin,
  {
    authenticate,
    cookieName: "adminjs",
    cookiePassword: "sessionsecret",
  },
  null,
  {
    store: sessionStore,
    resave: true,
    saveUninitialized: true,
    secret: "sessionsecret",
    cookie: {
      httpOnly: process.env.NODE_ENV === "production",
      secure: process.env.NODE_ENV === "production",
    },
    name: "adminjs",
  },
);
export { adminRouter };
