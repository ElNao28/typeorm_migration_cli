import { readFile, writeFile } from "fs/promises";
import {
  FileSystemRepository,
  type ConfigurationFile,
} from "../../domain/index.js";
import { existsSync } from "fs";
import { join } from "path";
import { cwd } from "process";
import { ConfigurationFileSchema } from "../../domain/schemas/configuration-file.schema.js";

export class FileSystemRepositoryImpl extends FileSystemRepository {
  public readFile(path: string): Promise<string> {
    return readFile(path, "utf8");
  }

  public async writeFile(path: string, data: string | Buffer): Promise<void> {
    await writeFile(path, data, { flag: "wx" });
  }

  public findFile(path: string): boolean {
    return existsSync(path);
  }

  public async findConfiguration(): Promise<ConfigurationFile> {
    const configurationPath = join(cwd(), "typeorm-migration.config.json");

    if (!this.findFile(configurationPath))
      throw Error("Configuration file not found!");

    const fileConfiguration = await this.readFile(configurationPath);

    const fileParsed = JSON.parse(fileConfiguration);

    const { success, data } = ConfigurationFileSchema.safeParse(fileParsed);

    if (!success) throw Error("Configuration file invalid");

    return data;
  }
}
