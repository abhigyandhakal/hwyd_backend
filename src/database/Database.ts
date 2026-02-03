import knex, { Knex } from "knex";
import { loadDbConfig } from "../config/dbConfig";

export class Database {
  private static instance: Knex;

  static async init(): Promise<void> {
    if (!Database.instance) {
      const config = await loadDbConfig();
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
