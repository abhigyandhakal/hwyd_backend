import { Knex } from "knex";
import { Database } from "./Database";

export abstract class BaseDbClient {
  protected readonly db: Knex;

  constructor() {
    this.db = Database.get();
  }
}
