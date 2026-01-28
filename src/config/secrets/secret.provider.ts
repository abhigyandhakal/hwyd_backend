export interface SecretProvider {
  get<T = string>(key: string): Promise<T>;
}
