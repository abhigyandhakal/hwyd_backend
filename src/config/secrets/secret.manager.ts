// src/config/secret.manager.ts
import { AwsSecretProvider } from "./aws-secret.provider";
import { EnvSecretProvider } from "./env-secret.provider";

/**
 * SecretManager automatically switches between local env and cloud secrets.
 */
export class SecretManager {
  private provider: { get<T = string>(key: string): Promise<T> };

  constructor() {
    const nodeEnv = process.env.NODE_ENV || "local";
    const isLocal = ["local", "development"].includes(nodeEnv);

    if (isLocal) {
      this.provider = new EnvSecretProvider();
    } else {
      if (!process.env.AWS_SECRET_NAME || !process.env.AWS_REGION) {
        throw new Error(
          "AWS_SECRET_NAME and AWS_REGION must be set in cloud environment",
        );
      }
      this.provider = new AwsSecretProvider(
        process.env.AWS_SECRET_NAME,
        process.env.AWS_REGION,
      );
    }
  }

  /**
   * Fetches a secret by key.
   * - Local: from environment variables
   * - Cloud: from AWS Secrets Manager
   */
  get<T = string>(key: string): Promise<T> {
    return this.provider.get<T>(key);
  }
}
