import { join } from "node:path";
import { cwd } from "node:process";
import type { FileSystemRepository } from "../../domain/index.js";

interface GenerateConfigurationFileUseCase {
  execute: () => Promise<void>;
}

export class GenerateConfigurationFile implements GenerateConfigurationFileUseCase {
  constructor(private readonly fileSystemRepository: FileSystemRepository) {}
  public async execute(): Promise<void> {
    const template = {
      datasource: "database/postgres.datasource.ts",
      migrationsPath: "database/migrations",
    };

    const destinationDirectory = join(cwd(), "typeorm-migration.config.json");

    if (this.fileSystemRepository.findFile(destinationDirectory)) {
      console.log("Configuration file already exists!");
      return;
    }

    await this.fileSystemRepository.writeFile(
      destinationDirectory,
      JSON.stringify(template, null, 2),
    );

    console.log("Configuration file created!");
  }
}
