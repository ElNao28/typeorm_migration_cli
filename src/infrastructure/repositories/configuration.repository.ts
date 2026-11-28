import { join } from "node:path";
import { cwd } from "node:process";
import {
  ConfigurationRepository,
  type ConfigurationFile,
} from "../../domain/index.js";
import { existsSync } from "node:fs";
import { readFile } from "node:fs/promises";
import { ConfigurationFileSchema } from "../../domain/schemas/configuration-file.schema.js";
import { LOCK_FILES, type PackageManager } from "../../config/index.js";

export class ConfigurationRepositoryImpl extends ConfigurationRepository {
  public async findConfiguration(): Promise<ConfigurationFile> {
    const configurationPath = join(cwd(), "typeorm-migration.config.json");

    if (!existsSync(configurationPath))
      throw Error("Configuration file not found!");

    const fileConfiguration = await readFile(configurationPath, "utf8");

    const fileParsed = JSON.parse(fileConfiguration);

    const { success, data } = ConfigurationFileSchema.safeParse(fileParsed);

    if (!success) throw Error("Configuration file invalid");

    const [datasource, migrationsPath] = [
      join(cwd(), data.datasource),
      join(cwd(), data.migrationsPath),
    ];

    return { datasource, migrationsPath };
  }

  public findPackageManager(): PackageManager {
    for (const { file, manager } of LOCK_FILES) {
      const pathFile = join(cwd(), file);
      if (existsSync(pathFile)) return manager;
    }
    throw Error("Package lock not found");
  }
}
