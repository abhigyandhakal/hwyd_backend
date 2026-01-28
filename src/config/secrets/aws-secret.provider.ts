import {
  SecretsManagerClient,
  GetSecretValueCommand,
} from "@aws-sdk/client-secrets-manager";
import { SecretProvider } from "./secret.provider";

export class AwsSecretProvider implements SecretProvider {
  private client: SecretsManagerClient;
  private cache: Record<string, any> | null = null;

  constructor(secretName: string, region: string) {
    this.client = new SecretsManagerClient({ region });
    this.secretName = secretName;
  }

  private secretName: string;

  private async loadSecrets() {
    if (this.cache) return this.cache;

    const command = new GetSecretValueCommand({ SecretId: this.secretName });
    const res = await this.client.send(command);

    if (!res.SecretString) {
      throw new Error("Secrets Manager returned empty secret string");
    }

    this.cache = JSON.parse(res.SecretString);

    return this.cache;
  }

  async get<T = string>(key: string): Promise<T> {
    const secrets = await this.loadSecrets();

    if (!secrets || !(key in secrets)) {
      throw new Error(`Secret ${key} not found in Secrets Manager`);
    }

    return secrets[key];
  }
}
