export interface ConfigurationFile {
  datasource: string;
  migrationsPath: string;
}

export abstract class FileSystemRepository {
  abstract readFile(path: string): Promise<string>;
  abstract writeFile(path: string, data: string | Buffer): Promise<void>;
  abstract findFile(path: string): boolean;
  abstract findConfiguration(): Promise<ConfigurationFile>;
}
