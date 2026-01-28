import { SecretProvider } from "./secret.provider";

export class EnvSecretProvider implements SecretProvider {
  /**
   * Retrieves an environment variable by key.
   *
   * @param key - The name of the environment variable.
   * @returns The value of the variable.
   * @throws Error if the variable is not set.
   */
  async get<T = string>(key: string): Promise<T> {
    const value = process.env[key];

    if (!value) {
      throw new Error(`Missing local env secret: ${key}`);
    }

    return value as T;
  }
}
