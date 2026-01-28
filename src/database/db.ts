import knex, { Knex } from "knex";
import { getConfig } from "./knexfile";

export class Database {
  private static instance: Knex;

  static async init(): Promise<void> {
    if (!Database.instance) {
      const config = await getConfig();
      Database.instance = knex(config);
    }
  }

  static get(): Knex {
    if (!Database.instance) {
      throw new Error("Database not initialized. Call Database.init() first.");
    }
    return Database.instance;
  }
}
