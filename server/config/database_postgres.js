import { ProdutoEntity } from "../entities/produto.entity.js";
import { DataSource } from "typeorm";
import dotenv from "dotenv";
import path from "node:path";
import { fileURLToPath } from "node:url";

const currentFile = fileURLToPath(import.meta.url);
const currentDirectory = path.dirname(currentFile);

dotenv.config({
  path: path.resolve(currentDirectory, "../.env"),
});

export const AppDataSource = new DataSource({
  type: "postgres",
  url: process.env.DATABASE_URL,
  host: process.env.DB_HOST || "localhost",
  port: Number(process.env.DB_PORT) || 5432,
  username: process.env.DB_USER || "postgres",
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME || "e-commerce-velon",
  synchronize: true,
  logging: true,
  entities: [ProdutoEntity],
  ssl: process.env.DATABASE_URL ? { rejectUnauthorized: false } : false,
});
