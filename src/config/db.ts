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
