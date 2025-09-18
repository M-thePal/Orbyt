// Adminjs-express imports
import { admin } from "./adminjs/adminjs.js";
import express from "express";
import dotenv from "dotenv";
import { adminRouter } from "./auth/admin-router.js";
// Module imports
import { userRoutes } from './modules/user/user.controller.js';

// Adminjs configs
const PORT = 3003;
dotenv.config();
declare global {
  interface BigInt {
    toJSON(): string;
  }
}

(BigInt.prototype as any).toJSON = function () {
  return this.toString();
};



const start = async () => {
  const app = express();
  app.use(admin.options.rootPath, adminRouter);

  userRoutes(app);
  app.listen(PORT, () => {
    console.log(
        `AdminJS started on http://localhost:${PORT}${admin.options.rootPath}`,
    );
  });
};

start();
