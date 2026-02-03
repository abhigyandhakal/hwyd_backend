import type { Knex } from "knex";
import { loadDbConfigSync } from "./src/config/dbConfig";

const dbConfig = loadDbConfigSync();
const env = process.env.NODE_ENV || "development";

const config: Record<string, Knex.Config> = {
  development: {
    ...dbConfig,
    migrations: {
      directory: "./migrations",
      extension: "ts",
    },
  },
  production: {
    ...dbConfig,
    migrations: {
      directory: "./migrations",
      extension: "ts",
    },
  },
};

export default config[env];
