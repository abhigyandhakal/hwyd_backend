import { SecretManager } from "./secrets/secret.manager";

export interface DbConfig {
  client: string;
  connection: {
    host: string;
    port: number;
    user: string;
    password: string;
    database: string;
    ssl?: boolean | { rejectUnauthorized: boolean };
  };
}

/**
 * Runtime DB config (ASYNC)
 * Used by the application
 */
export async function loadDbConfig(): Promise<DbConfig> {
  const secrets = new SecretManager();
  const isProduction = process.env.NODE_ENV === "production";

  return {
    client: "pg",
    connection: {
      host: await secrets.get("DB_HOST"),
      port: Number(await secrets.get("DB_PORT")),
      user: await secrets.get("DB_USER"),
      password: await secrets.get("DB_PASSWORD"),
      database: await secrets.get("DB_NAME"),
      ssl: isProduction ? { rejectUnauthorized: true } : false,
    },
  };
}

/**
 * CLI DB config (SYNC)
 * Used ONLY by knex migrations
 */
export function loadDbConfigSync(): DbConfig {
  const isProduction = process.env.NODE_ENV === "production";

  return {
    client: "pg",
    connection: {
      host: process.env.DB_HOST!,
      port: Number(process.env.DB_PORT!),
      user: process.env.DB_USER!,
      password: process.env.DB_PASSWORD!,
      database: process.env.DB_NAME!,
      ssl: isProduction ? { rejectUnauthorized: true } : false,
    },
  };
}
