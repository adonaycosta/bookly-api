export interface BcryptHasher {
  hash(plain: string): Promise<string>;
}
