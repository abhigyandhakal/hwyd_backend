import type { Knex } from "knex";
import { loadDbConfig } from "../config/db";

export async function getConfig() {
  const dbConfig = await loadDbConfig();
  const environment = process.env.NODE_ENV || "development";

  const config: { [key: string]: Knex.Config } = {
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
      pool: {
        min: 2,
        max: 10,
      },
      connection: {
        ssl: { rejectUnauthorized: true },
      },
    },
  };

  return config[environment];
}

module.exports = getConfig();
