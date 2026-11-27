import type { PackageManager } from "../../config/index.js";

export interface ConfigurationFile {
  datasource: string;
  migrationsPath: string;
}

export abstract class ConfigurationRepository {
  abstract findConfiguration(): Promise<ConfigurationFile>;
  abstract findPackageManager(): PackageManager;
}
