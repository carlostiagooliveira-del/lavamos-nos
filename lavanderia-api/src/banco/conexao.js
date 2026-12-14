import Database from "better-sqlite3";
import { readFileSync } from "node:fs";

const db = new Database("src/banco/lavanderia.db");

const schema = readFileSync("src/banco/schema.sql", "utf-8");
db.exec(schema);

export default db;