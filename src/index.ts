// Adminjs-express imports
import { admin } from "./adminjs/adminjs.js";
import express from "express";
import dotenv from "dotenv";
import {  initAdminRouter } from './auth/admin-router.js';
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

import bcrypt from "bcrypt";
import { prisma } from './prisma/index.js';

const generateAdmin = async () => {
  const password = await bcrypt.hash('123', 10);
  const superAdmin = await prisma.user.findMany({ where: { role: 'ADMIN' } });
  if (superAdmin.length === 0) {
    await prisma.user.create({
      data: {
        name: 'admin',
        username: 'admin',
        email: 'admin@admin.com',
        password,
        role: 'ADMIN',
      },
    });
    console.log('Admin created');
  }
};

const start = async () => {
  const app = express();
  const adminRouter = await initAdminRouter();
  app.use(admin.options.rootPath, adminRouter);
  await generateAdmin()
  userRoutes(app);
  app.listen(PORT, () => {
    console.log(
        `AdminJS started on http://localhost:${PORT}${admin.options.rootPath}!`,
    );
  });
};

start();
