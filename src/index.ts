import { admin } from "./adminjs/adminjs.js";
import express from "express";
import dotenv from "dotenv";
import * as path from "path";
import { adminRouter } from "./auth/admin-router.js";
import { __dirname } from "./utils/config-static-path.js";
import {getLeafletDist} from "@adminjs/leaflet";
const PORT = 3003;

dotenv.config();

declare global {
  interface BigInt {
    toJSON(): string;
  }
}

// Implement the toJSON method for BigInt
(BigInt.prototype as any).toJSON = function () {
  return this.toString();
};


const start = async () => {
  const app = express();
  app.use(admin.options.rootPath, adminRouter);
  app.use(express.static(path.join(__dirname, "../public")));
  app.use(express.static(getLeafletDist()));

  app.listen(PORT, () => {
    console.log(
        `AdminJS started on http://localhost:${PORT}${admin.options.rootPath}`,
    );
  });
};

start();
